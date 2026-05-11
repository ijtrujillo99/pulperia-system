using Microsoft.AspNetCore.Mvc;

namespace Pulperia.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok(new { status = "healthy", service = "pulperia-api" });
}
