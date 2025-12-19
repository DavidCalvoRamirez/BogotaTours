using Microsoft.EntityFrameworkCore;

namespace BogotaToursAPI.Models
{
    // DbContext representa la conexión entre la aplicación y la base de datos
    // Aquí se definen las tablas y sus relaciones
    public partial class BdBogotaToursContext : DbContext
    {
        public BdBogotaToursContext()
        {
        }

        // Constructor usado por inyección de dependencias
        public BdBogotaToursContext(DbContextOptions<BdBogotaToursContext> options)
            : base(options)
        {
        }

        // Representa la tabla Reserva
        public virtual DbSet<Reserva> Reservas { get; set; }

        // Representa la tabla Tour
        public virtual DbSet<Tour> Tours { get; set; }

        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            // Normalmente la cadena de conexión va en Program.cs o appsettings.json
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            // Configuración de la tabla Reserva
            modelBuilder.Entity<Reserva>(entity =>
            {
                entity.HasKey(e => e.IdReserva);
                entity.ToTable("Reserva");

                entity.Property(e => e.IdReserva).HasColumnName("Id_Reserva");
                entity.Property(e => e.CantPersonas).HasColumnName("Cant_Personas");
                entity.Property(e => e.FechaReserva).HasColumnName("Fecha_Reserva");
                entity.Property(e => e.IdTour).HasColumnName("Id_tour");

                // Relación: una reserva pertenece a un tour
                entity.HasOne(d => d.IdTourNavigation)
                      .WithMany(p => p.Reservas)
                      .HasForeignKey(d => d.IdTour)
                      .OnDelete(DeleteBehavior.ClientSetNull)
                      .HasConstraintName("FK_Reserva_Tour");
            });

            // Configuración de la tabla Tour
            modelBuilder.Entity<Tour>(entity =>
            {
                entity.HasKey(e => e.IdTour);
                entity.ToTable("Tour");
                entity.Property(e => e.IdTour).HasColumnName("Id_tour");
            });
        }
    }
}
