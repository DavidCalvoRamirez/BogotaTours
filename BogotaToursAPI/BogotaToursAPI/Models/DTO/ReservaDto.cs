namespace BogotaToursAPI.Models.DTO
{
    public class ReservaDto
    {
        public int IdReserva { get; set; }
        public string Nombre { get; set; } = null!;
        public string Correo { get; set; } = null!;
        public DateTime FechaReserva { get; set; }
        public int CantPersonas { get; set; }
        public int IdTour { get; set; }
        public string? NombreTour { get; set; } = null!;
    }
}
