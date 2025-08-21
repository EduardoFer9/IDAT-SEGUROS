using System.ComponentModel.DataAnnotations;

namespace SegurosIDAT.API.Models
{
    public class Cliente
    {
        public int Id { get; set; }

        [MaxLength(100)]
        public string? Nombre { get; set; }

        [Required, MaxLength(100), EmailAddress]
        public string Correo { get; set; } = null!;

        [Required, MaxLength(30)]
        public string TipoDocumento { get; set; } = null!;

        [Required, MaxLength(20)]
        public string NumeroDocumento { get; set; } = null!;
    }
}
