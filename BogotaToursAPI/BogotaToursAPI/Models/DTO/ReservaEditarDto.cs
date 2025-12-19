namespace BogotaToursAPI.Models.DTO
{
    // DTO usado cuando se va a EDITAR o CONSULTAR una reserva por ID
    // Contiene solo los campos necesarios para el formulario
    public class ReservaEditarDto
    {
        public int IdReserva { get; set; }

        public string Nombre { get; set; } = null!;

        public string Correo { get; set; } = null!;

        public DateTime FechaReserva { get; set; }

        public int CantPersonas { get; set; }

        // Id del tour asociado a la reserva
        public int IdTour { get; set; }
    }
}
