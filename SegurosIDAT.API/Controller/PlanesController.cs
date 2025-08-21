using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SegurosIDAT.API.Data;
using SegurosIDAT.API.Models;

namespace SegurosIDAT.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PlanesController : ControllerBase
    {
        private readonly AppDbContext _context;
        public PlanesController(AppDbContext context) => _context = context;

        // GET: api/planes?tipoVehiculo=Vehiculo
        [HttpGet]
        public async Task<IActionResult> GetPlanes([FromQuery] string? tipoVehiculo)
        {
            var query = _context.Planes.AsQueryable();

            if (!string.IsNullOrEmpty(tipoVehiculo))
            {
                query = query.Where(p => p.TipoVehiculo == tipoVehiculo);
            }

            var planes = await query.ToListAsync();
            return Ok(planes);
        }
    }
}
