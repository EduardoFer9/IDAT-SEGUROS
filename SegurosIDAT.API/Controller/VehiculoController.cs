using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SegurosIDAT.API.Data;
using SegurosIDAT.API.Models;
using System.Text.RegularExpressions;

namespace SegurosIDAT.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class VehiculosController : ControllerBase
    {
        private readonly AppDbContext _context;
        public VehiculosController(AppDbContext context) => _context = context;

        // Patrón para validar placas: letras, números y un guion
        private readonly Regex _placaRegex = new Regex(@"^[A-Z0-9-]+$", RegexOptions.IgnoreCase);

        // ✅ Verificar placa (ruta fija y usada también en CreatedAtAction)
        [HttpGet("placa/{placa}")]
        public async Task<ActionResult<Vehiculo>> GetByPlaca(string placa)
        {
            if (string.IsNullOrWhiteSpace(placa) || !_placaRegex.IsMatch(placa))
                return BadRequest(new { message = "Placa inválida. Use solo letras, números y un guion (-)." });

            var placaNormalizada = placa.Trim().ToUpper();

            var vehiculo = await _context.Vehiculos
                .FirstOrDefaultAsync(v => v.Placa != null && v.Placa.Trim().ToUpper() == placaNormalizada);


            if (vehiculo == null)
                return NotFound(new { message = "Vehículo no encontrado" });

            return Ok(vehiculo);
        }

        // ✅ Crear vehículo
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Vehiculo vehiculo)
        {
            if (vehiculo == null || string.IsNullOrWhiteSpace(vehiculo.Placa) || !_placaRegex.IsMatch(vehiculo.Placa))
                return BadRequest(new { message = "Placa inválida. Use solo letras, números y un guion (-)." });

            vehiculo.Placa = vehiculo.Placa.Trim().ToUpper();

            // Evitar duplicados
            if (await _context.Vehiculos.AnyAsync(v => v.Placa == vehiculo.Placa))
                return Conflict(new { message = $"El vehículo con placa {vehiculo.Placa} ya existe" });

            _context.Vehiculos.Add(vehiculo);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetByPlaca), new { placa = vehiculo.Placa }, vehiculo);
        }

        // ✅ Listar todos
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var lista = await _context.Vehiculos.AsNoTracking().ToListAsync();
            return Ok(lista);
        }
    }
}
