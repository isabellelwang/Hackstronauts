#region Using Directives

//System Namespaces

//Project Namespaces

//Microsoft Namespaces

//Thirdparty Namespaces
using Newtonsoft.Json;

//Azure Namespaces

#endregion

namespace HRB.OpenIt.Intellisave.Models
{
    public class InputQuery
    {
        [JsonProperty("Question")]
        public string? Question { get; set; }
    }

}
