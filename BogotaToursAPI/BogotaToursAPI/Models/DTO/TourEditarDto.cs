namespace BogotaToursAPI.Models.DTO
{   
    // DTO usado para crear, editar y consultar tours
    public class TourEditarDto
    {
        public int IdTour { get; set; }
        public string Nombre { get; set; } = null!;
        public string Descripcion { get; set; } = null!;
        public int PrecioPersona { get; set; }
    }
}
