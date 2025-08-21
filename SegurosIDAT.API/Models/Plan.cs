using System.ComponentModel.DataAnnotations;

namespace SegurosIDAT.API.Models
{
    public class Plan
    {
        public int Id { get; set; }

        [Required, MaxLength(50)]
        public string Nombre { get; set; } = null!;

        [Required]
        public decimal Precio { get; set; }

        [MaxLength(300)]
        public string? Cobertura { get; set; }

        [MaxLength(100)]
        public string? Imagen { get; set; }

        [MaxLength(500)]
        public string? Descripcion { get; set; }

        [Required, MaxLength(20)]
        public string TipoVehiculo { get; set; } = null!;
    }
}
