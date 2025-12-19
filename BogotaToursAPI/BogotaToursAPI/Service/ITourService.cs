using BogotaToursAPI.Models;
using BogotaToursAPI.Models.DTO;

namespace BogotaToursAPI.Service
{
    // Contrato de operaciones para los tours
    public interface ITourService
    {
        Task<List<TourEditarDto>> AllTour();
        Task<int> AddTour(TourEditarDto modelo);
        Task<int> UpdateTour(int id, TourEditarDto modelo);
        Task<int> DeleteTour(int id);
        Task<TourEditarDto?> GetTourById(int id);

    }
}
