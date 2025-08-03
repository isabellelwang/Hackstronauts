using System.Collections.Generic;
using System.IO;
using System.Linq;
using Microsoft.Extensions.Logging;
namespace HRB.OpenIt.Intellisave.Services
{
    public class FaqService
    {
        private readonly Dictionary<string, string> _faqMap;

        public FaqService(ILogger<FaqService> logger)
        {
            var path = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "Data", "faq.txt");

            if (!File.Exists(path))
            {
                logger.LogWarning("FAQ file not found at: " + path);
                _faqMap = new();
                return;
            }

            _faqMap = File.ReadAllLines(path)
                          .Where(line => line.Contains("::"))
                          .Select(line => line.Split("::"))
                          .ToDictionary(parts => parts[0].Trim(), parts => parts[1].Trim());
        }

        public string GetAnswer(string question)
        {
            var cleanedInput = question?.ToLowerInvariant().Trim();

            // Exact match (case-insensitive)
            var exactMatch = _faqMap.FirstOrDefault(pair =>
                pair.Key.Equals(cleanedInput, StringComparison.OrdinalIgnoreCase));
            if (!string.IsNullOrEmpty(exactMatch.Value))
                return exactMatch.Value;

            // Fuzzy contains match
            var partialMatch = _faqMap.FirstOrDefault(pair =>
                cleanedInput.Contains(pair.Key.ToLowerInvariant()));
            if (!string.IsNullOrEmpty(partialMatch.Value))
                return partialMatch.Value;

            // Keyword match (looser fallback)
            foreach (var pair in _faqMap)
            {
                var keyWords = pair.Key.ToLowerInvariant().Split(' ');
                if (keyWords.Any(word => cleanedInput.Contains(word)))
                    return pair.Value;
            }

            return null; // No match found
        }
    }
}
