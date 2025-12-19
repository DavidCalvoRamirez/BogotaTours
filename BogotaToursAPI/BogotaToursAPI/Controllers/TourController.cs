using BogotaToursAPI.Models.DTO;
using BogotaToursAPI.Service;
using Microsoft.AspNetCore.Mvc;

namespace BogotaToursAPI.Controllers
{
    // Controlador encargado de la gestión de tours
    // Ruta base: api/Tour
    [Route("api/[controller]")]
    [ApiController]
    public class TourController : ControllerBase
    {
        // Servicio que maneja la lógica de negocio de los tours
        private readonly ITourService _service;

        // Inyección del servicio por el constructor
        public TourController(ITourService service)
        {
            _service = service;
        }


        // OBTENER TODOS LOS TOURS
        // GET: api/Tour
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var lista = await _service.AllTour();
            return Ok(lista);
        }


        // CREAR UN TOUR
        // POST: api/Tour
        [HttpPost]
        public async Task<IActionResult> Add([FromBody] TourEditarDto modelo)
        {
            // Se utiliza un DTO para evitar exponer la entidad directamente
            var resultado = await _service.AddTour(modelo);

            if (resultado > 0)
                return Ok(new { mensaje = "Tour creado correctamente" });

            return BadRequest(new { mensaje = "No se pudo crear el tour." });
        }


        // ACTUALIZAR UN TOUR
        // PUT: api/Tour/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] TourEditarDto modelo)
        {
            var filas = await _service.UpdateTour(id, modelo);

            if (filas == 0)
                return NotFound(new { mensaje = "Tour no encontrado para actualizar" });

            return Ok(new { mensaje = "Tour actualizado correctamente" });
        }


        // OBTENER TOUR POR ID
        // GET: api/Tour/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var tour = await _service.GetTourById(id);

            if (tour == null)
                return NotFound(new { mensaje = "El tour no existe." });

            return Ok(tour);
        }


        // ELIMINAR UN TOUR
        // DELETE: api/Tour/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var resultado = await _service.DeleteTour(id);

            if (resultado == 0)
                return NotFound(new { mensaje = "No se pudo eliminar, el tour no existe" });

            return Ok(new { mensaje = "Tour eliminado correctamente" });
        }
    }
}
