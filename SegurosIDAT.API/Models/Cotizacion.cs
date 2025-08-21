using System;
using System.ComponentModel.DataAnnotations;

namespace SegurosIDAT.API.Models
{
    public class Cotizacion
    {
        public int Id { get; set; }

        [Required]
        public int ClienteId { get; set; }

        public Cliente? Cliente { get; set; }

        [Required]
        public int VehiculoId { get; set; }

        public Vehiculo? Vehiculo { get; set; }

        [Required]
        public int PlanId { get; set; }

        public Plan? Plan { get; set; }

        public DateTime Fecha { get; set; } = DateTime.UtcNow;
    }
}
