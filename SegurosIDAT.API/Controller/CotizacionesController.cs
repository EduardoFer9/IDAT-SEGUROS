using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SegurosIDAT.API.Data;
using SegurosIDAT.API.Models;

namespace SegurosIDAT.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CotizacionesController : ControllerBase
    {
        private readonly AppDbContext _context;
        public CotizacionesController(AppDbContext context) => _context = context;

        // POST: api/cotizaciones
        [HttpPost]
        public async Task<IActionResult> CrearCotizacion([FromBody] Cotizacion cotizacion)
        {
            cotizacion.Fecha = DateTime.Now;
            _context.Cotizaciones.Add(cotizacion);
            await _context.SaveChangesAsync();
            return Ok(cotizacion);
        }

        // GET: api/cotizaciones
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var lista = await _context.Cotizaciones
                        .Include(c => c.Cliente)
                        .Include(c => c.Vehiculo)
                        .Include(c => c.Plan)
                        .AsNoTracking()
                        .ToListAsync();
            return Ok(lista);
        }
    }
}
