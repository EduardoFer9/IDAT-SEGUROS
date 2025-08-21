using System.ComponentModel.DataAnnotations;

namespace SegurosIDAT.API.Models
{
    public class Vehiculo
    {
        [Key]
        public int IdVehiculo { get; set; }

        [Required]
        [MaxLength(10)]
        public string Placa { get; set; } = string.Empty;

        [MaxLength(50)]
        public string? Marca { get; set; } // nullable

        [MaxLength(50)]
        public string? Modelo { get; set; } // nullable

        public int? Año { get; set; } // nullable

        [MaxLength(50)]
        public string? TipoVehiculo { get; set; } // nullable

        [MaxLength(50)]
        public string? Uso { get; set; } // nullable
    }
}
