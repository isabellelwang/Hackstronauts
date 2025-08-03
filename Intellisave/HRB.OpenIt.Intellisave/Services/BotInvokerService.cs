#region Using Directives

//System Namespaces
using System.Security.Claims;

//Project Namespaces
using HRB.OpenIt.Intellisave.Interfaces;
//Microsoft Namespaces
using Microsoft.Bot.Builder.Integration.AspNet.Core;
using Microsoft.Bot.Schema;
using Microsoft.Bot.Builder;

//Thirdparty Namespaces

//Azure Namespaces

#endregion

namespace HRB.OpenIt.Intellisave.Services
{
    public class BotInvokerService : IBotInvokerService
    {
        private readonly CloudAdapter _adapter;
        private readonly IBot _bot;

        public BotInvokerService(CloudAdapter adapter, IBot bot)
        {
            _adapter = adapter;
            _bot = bot;
        }

        public async Task<string> GetBotResponseAsync(string userInput)
        {
            string responseText = null;

            var conversationReference = new ConversationReference
            {
                ChannelId = "api",
                ServiceUrl = "http://localhost",
                Conversation = new ConversationAccount(id: Guid.NewGuid().ToString()),
                User = new ChannelAccount(id: "user", name: "User"),
                Bot = new ChannelAccount(id: "bot", name: "Bot")
            };

            var identity = new ClaimsIdentity();

            await _adapter.ContinueConversationAsync(
                identity,
                conversationReference,
                async (turnContext, cancellationToken) =>
                {
                    turnContext.OnSendActivities(async (ctx, activities, next) =>
                    {
                        foreach (var activity in activities)
                        {
                            if (activity.Type == ActivityTypes.Message && !string.IsNullOrWhiteSpace(activity.Text))
                            {
                                responseText = activity.Text;
                            }
                        }

                        return await next();
                    });

                    turnContext.Activity.Type = ActivityTypes.Message;
                    turnContext.Activity.Text = userInput;

                    await _bot.OnTurnAsync(turnContext, cancellationToken);
                },
                CancellationToken.None
            );

            return responseText ?? "Bot did not respond with a message.";
        }
    }
}