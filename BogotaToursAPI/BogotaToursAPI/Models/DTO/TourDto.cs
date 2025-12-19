namespace BogotaToursAPI.Models.DTO
{
    public class TourDto
    {
        public string Nombre { get; set; } = null!;
        public string? Descripcion { get; set; }
        public int PrecioPersona { get; set; }
    }
}
