#region Using Directives

//System Namespaces

//Project Namespaces
using HRB.OpenIt.Intellisave.Interfaces;
using HRB.OpenIt.Intellisave.Models;


//Microsoft Namespaces

using Microsoft.AspNetCore.Mvc;
//Thirdparty Namespaces

//Azure Namespaces

#endregion

namespace HRB.OpenIt.Intellisave.Controllers
{
    [ApiController]
    public class IntellisaveController : ControllerBase
    {
        #region Fields

        private readonly ILogger<IntellisaveController> _logger;
        private readonly IBotInvokerService _invokerService;

        #endregion

        #region Constructor

        public IntellisaveController(ILogger<IntellisaveController> logger, IBotInvokerService invokerService)
        {
            _logger = logger;
            _invokerService = invokerService;
        }

        #endregion

        #region public Methods

        [Route("/api/save/inquiries")]
        [HttpPost]
        [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(string))]
        [ProducesResponseType(StatusCodes.Status400BadRequest, Type = typeof(string))]
        [ProducesResponseType(StatusCodes.Status500InternalServerError, Type = typeof(string))]
        public async Task<ActionResult<string>> PostInquiries([FromBody] BotMessageRequest request)
        {
            try
            {
                if (request.Message == null || string.IsNullOrWhiteSpace(request.Message))
                {
                    return BadRequest("Question is required.");
                }

                var response = await _invokerService.GetBotResponseAsync(request.Message);
                return Ok(new BotMessageResponse { Answer = response });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "An error occurred while processing the question.");
                return StatusCode(500, "An internal server error occurred.");
            }
        }

        #endregion
    }
}
