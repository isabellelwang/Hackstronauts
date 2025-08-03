using System.Threading;
using System.Threading.Tasks;
using Microsoft.Bot.Builder;
using Microsoft.Bot.Schema;
using HRB.OpenIt.Intellisave.Services;

namespace HRB.OpenIt.Intellisave.Utils
{
    public class MyBot : ActivityHandler
    {
        private readonly FaqService _faqService;

        public MyBot(FaqService faqService)
        {
            _faqService = faqService;
        }

        protected override async Task OnMessageActivityAsync(ITurnContext<IMessageActivity> turnContext, CancellationToken cancellationToken)
        {
            var userMessage = turnContext?.Activity?.Text?.ToLowerInvariant() ?? string.Empty;

            // 💡 Route to tax savings if keywords match
            if (userMessage.Contains("saving option") ||
                userMessage.Contains("optimize savings"))
            {
                var summary = TaxSavingsService.GetSavingsSummary();
                await turnContext.SendActivityAsync(MessageFactory.Text(summary), cancellationToken);
                return;
            }

            // 🔍 Otherwise, check FAQ file
            var answer = _faqService.GetAnswer(userMessage);

            if (!string.IsNullOrWhiteSpace(answer))
            {
                await turnContext.SendActivityAsync(MessageFactory.Text(answer), cancellationToken);
            }
            else
            {
                await turnContext.SendActivityAsync(MessageFactory.Text("Sorry, I don't have an answer for that yet."), cancellationToken);
            }
        }
    }
}
