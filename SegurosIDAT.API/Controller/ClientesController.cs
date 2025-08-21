using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SegurosIDAT.API.Data;
using SegurosIDAT.API.Models;

namespace SegurosIDAT.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ClientesController : ControllerBase
    {
        private readonly AppDbContext _context;
        public ClientesController(AppDbContext context) => _context = context;

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Cliente cliente)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            cliente.NumeroDocumento = cliente.NumeroDocumento.Trim();
            cliente.TipoDocumento = cliente.TipoDocumento.Trim();
            _context.Clientes.Add(cliente);
            await _context.SaveChangesAsync();
            return Ok(cliente);
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var list = await _context.Clientes.AsNoTracking().ToListAsync();
            return Ok(list);
        }
    }
}
