using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UserController : Controller
    {
        // GET: api/user/profile
        [HttpGet("profile")]
        [Authorize] //  This makes the route protected
        public IActionResult GetProfile()
        {
            // Extract info from JWT
            var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var email = User.FindFirst(ClaimTypes.Email)?.Value;

            return Ok(new
            {
                message = "Profile loaded successfully",
                userId,
                email
            });
        }
    }
}
