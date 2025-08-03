#region Using Directives

//System Namespaces

//Project Namespaces

//Microsoft Namespaces
using Microsoft.Bot.Builder;
using Microsoft.Bot.Builder.Integration.AspNet.Core;
using Microsoft.Bot.Connector.Authentication;
using Microsoft.Bot.Schema;

//Thirdparty Namespaces

//Azure Namespaces

#endregion

namespace HRB.OpenIt.Intellisave.Utils
{
    public class CloudAdapterWithErrorHandler : CloudAdapter
    {
            public CloudAdapterWithErrorHandler(BotFrameworkAuthentication auth, ILogger<CloudAdapter> logger)
                : base(auth, logger)
            {
                OnTurnError = async (turnContext, exception) =>
                {
                    logger.LogError(exception, "Unhandled error occurred during bot turn.");
                    await turnContext.SendActivityAsync("Oops! Something went wrong.");
                };
            }

            public override async Task<ResourceResponse[]> SendActivitiesAsync(ITurnContext turnContext, Activity[] activities, CancellationToken cancellationToken)
            {
                // Prevent actual HTTP POST attempts by simulating delivery
                return activities
                    .Where(activity => activity != null)
                    .Select(activity => new ResourceResponse(activity.Id ?? Guid.NewGuid().ToString()))
                    .ToArray();
            }
        }
}
