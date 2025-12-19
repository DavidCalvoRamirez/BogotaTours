using BogotaToursAPI.Models.DTO;

namespace BogotaToursAPI.Service
{
    // Define qué operaciones se pueden hacer con las reservas
    // El controlador solo conoce esta interfaz, no la implementación
    public interface IReservaService
    {
        Task<List<ReservaDto>> AllReserva();

        Task<int> AddReserva(ReservaDto modelo);

        Task<int> UpdateReserva(int id, ReservaDto modelo);

        Task<int> DeleteReserva(int id);

        // Usado para cargar una reserva específica en el formulario
        Task<ReservaEditarDto?> GetReservaById(int id);
    }
}
