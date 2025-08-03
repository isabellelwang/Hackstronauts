namespace HRB.OpenIt.Intellisave.Interfaces
{
    public interface IBotInvokerService
    {
        Task<string> GetBotResponseAsync(string userInput);
    }
}
