using Microsoft.EntityFrameworkCore;
using SegurosIDAT.API.Models;

namespace SegurosIDAT.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Cliente> Clientes { get; set; } = null!;
        public DbSet<Vehiculo> Vehiculos { get; set; } = null!;
        public DbSet<Plan> Planes { get; set; } = null!;
        public DbSet<Cotizacion> Cotizaciones { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Configuración de Vehiculo (incluyendo nuevo campo Uso)
            modelBuilder.Entity<Vehiculo>(entity =>
            {
                entity.HasKey(v => v.IdVehiculo);
                entity.Property(v => v.Placa).IsRequired().HasMaxLength(10);
                entity.Property(v => v.Marca).HasMaxLength(50);
                entity.Property(v => v.Modelo).HasMaxLength(50);
                entity.Property(v => v.Año);
                entity.Property(v => v.TipoVehiculo).IsRequired().HasMaxLength(20);
                entity.Property(v => v.Uso).IsRequired().HasMaxLength(20); // Nuevo campo
            });

            // Datos semilla para Planes
            modelBuilder.Entity<Plan>().HasData(
                new Plan
                {
                    Id = 1,
                    Nombre = "Plan Básico",
                    Precio = 150,
                    Cobertura = "Cobertura básica",
                    TipoVehiculo = "Moto"
                },
                new Plan
                {
                    Id = 2,
                    Nombre = "Plan Premium",
                    Precio = 300,
                    Cobertura = "Cobertura completa",
                    TipoVehiculo = "Vehículo"
                },
                new Plan
                {
                    Id = 3,
                    Nombre = "Plan Gold",
                    Precio = 450,
                    Cobertura = "Cobertura premium",
                    TipoVehiculo = "Camioneta"
                }
            );

            base.OnModelCreating(modelBuilder);
        }
    }
}
