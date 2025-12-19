using BogotaToursAPI.Models.DTO;
using BogotaToursAPI.Service;
using Microsoft.AspNetCore.Mvc;

namespace BogotaToursAPI.Controllers
{
    // Este controlador expone los endpoints HTTP relacionados con las reservas
    // La ruta base será: api/Reserva
    [Route("api/[controller]")]
    [ApiController]
    public class ReservaController : ControllerBase
    {
        // Servicio que contiene la lógica del negocio de reservas
        // El controlador NO accede directamente a la base de datos
        private readonly IReservaService _service;

        // Inyección de dependencias:
        // ASP.NET Core se encarga de crear la implementación de IReservaService
        public ReservaController(IReservaService service)
        {
            _service = service;
        }


        // LISTAR TODAS LAS RESERVAS
        // GET: api/Reserva
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            // Llama al servicio para obtener la lista completa de reservas
            var lista = await _service.AllReserva();

            // Retorna 200 OK junto con la información
            return Ok(lista);
        }


        // CREAR UNA RESERVA
        // POST: api/Reserva
        [HttpPost]
        public async Task<IActionResult> Add([FromBody] ReservaDto modelo)
        {
            // El DTO contiene solo los datos necesarios para crear una reserva
            var result = await _service.AddReserva(modelo);

            // -1 significa que el tour asociado no existe
            if (result == -1)
                return BadRequest(new { mensaje = "El Tour asociado no existe." });

            // 0 significa que ocurrió un error al insertar
            if (result == 0)
                return BadRequest(new { mensaje = "No se pudo crear la reserva." });

            // Si todo sale bien
            return Ok(new { mensaje = "Reserva creada correctamente." });
        }


        // ACTUALIZAR UNA RESERVA
        // PUT: api/Reserva/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] ReservaDto modelo)
        {
            // Se envía el id por URL y los datos actualizados por el body
            var result = await _service.UpdateReserva(id, modelo);

            // Si no existe la reserva
            if (result == 0)
                return NotFound(new { mensaje = "La reserva no existe." });

            // Si el tour asociado no existe
            if (result == -1)
                return BadRequest(new { mensaje = "El Tour asociado no existe." });

            return Ok(new { mensaje = "Reserva actualizada correctamente." });
        }


        // OBTENER RESERVA POR ID
        // GET: api/Reserva/{id}
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            // Se consulta una reserva específica
            var reserva = await _service.GetReservaById(id);

            if (reserva == null)
                return NotFound(new { mensaje = "La reserva no existe." });

            return Ok(reserva);
        }


        // ELIMINAR UNA RESERVA
        // DELETE: api/Reserva/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var result = await _service.DeleteReserva(id);

            if (result == 0)
                return NotFound(new { mensaje = "La reserva no existe." });

            return Ok(new { mensaje = "Reserva eliminada correctamente." });
        }
    }
}
