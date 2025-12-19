namespace BogotaToursAPI.Models
{
    // Representa una fila de la tabla Reserva
    public partial class Reserva
    {
        public int IdReserva { get; set; }

        public string Nombre { get; set; } = null!;

        public string Correo { get; set; } = null!;

        public DateTime FechaReserva { get; set; }

        public int CantPersonas { get; set; }

        // Clave foránea hacia Tour
        public int IdTour { get; set; }

        // Navegación: permite acceder al tour relacionado
        public virtual Tour IdTourNavigation { get; set; } = null!;
    }
}
