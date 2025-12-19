namespace BogotaToursAPI.Models
{
    // Representa un tour turístico
    public partial class Tour
    {
        // Llave primaria del tour
        public int IdTour { get; set; }

        // Nombre del tour (obligatorio)
        public string Nombre { get; set; } = null!;

        // Descripción del tour (puede ser nula)
        public string? Descripcion { get; set; }

        // Precio por persona del tour
        public int PrecioPersona { get; set; }

        // Relación uno a muchos:
        // Un tour puede tener muchas reservas asociadas
        public virtual ICollection<Reserva> Reservas { get; set; } = new List<Reserva>();
    }
}
