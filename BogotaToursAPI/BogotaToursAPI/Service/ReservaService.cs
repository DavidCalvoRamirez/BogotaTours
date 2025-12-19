using BogotaToursAPI.Models;
using BogotaToursAPI.Models.DTO;
using Microsoft.EntityFrameworkCore;
using Microsoft.Data.SqlClient;
using System.Data;

namespace BogotaToursAPI.Service
{
    // Este servicio contiene TODA la lógica relacionada con las reservas.
    // El controlador solo llama a estos métodos, pero no sabe cómo funcionan internamente.
    public class ReservaService : IReservaService
    {
        private readonly BdBogotaToursContext _context;
        private readonly string _connectionString;

        // El DbContext se usa cuando queremos consultas simples (por ejemplo, buscar por ID)
        // La cadena de conexión se usa cuando llamamos procedimientos almacenados
        public ReservaService(BdBogotaToursContext context, IConfiguration config)
        {
            _context = context;
            _connectionString = config.GetConnectionString("conexion")!;
        }


        // MÉTODO: AddReserva
        // FUNCIÓN: Crear una nueva reserva en la base de datos
        public async Task<int> AddReserva(ReservaDto modelo)
        {
            // Se usa SqlConnection porque este método trabaja con un PROCEDIMIENTO ALMACENADO
            // No se usa Entity Framework para mantener la lógica en SQL
            using SqlConnection conn = new SqlConnection(_connectionString);

            // Se indica el nombre del procedimiento almacenado
            SqlCommand cmd = new SqlCommand("Reserva_Insertar", conn);

            // Se aclara que NO es una consulta SQL normal, sino un stored procedure
            cmd.CommandType = CommandType.StoredProcedure;

            // Cada parámetro corresponde a lo que el procedimiento espera recibir
            // Los valores vienen directamente del formulario de Angular
            cmd.Parameters.AddWithValue("@Nombre", modelo.Nombre);
            cmd.Parameters.AddWithValue("@Correo", modelo.Correo);
            cmd.Parameters.AddWithValue("@FechaReserva", modelo.FechaReserva);
            cmd.Parameters.AddWithValue("@CantidadPersonas", modelo.CantPersonas);
            cmd.Parameters.AddWithValue("@Id_tour", modelo.IdTour);

            // Se abre la conexión a la base de datos
            await conn.OpenAsync();

            // ExecuteNonQuery se usa cuando NO esperamos datos de retorno,
            // solo ejecutar una acción (INSERT, UPDATE, DELETE)
            await cmd.ExecuteNonQueryAsync();

            // Se retorna 1 para indicar que la operación fue exitosa
            // El controlador interpreta este valor
            return 1;
        }


        // MÉTODO: AllReserva
        // FUNCIÓN: Listar todas las reservas
        public async Task<List<ReservaDto>> AllReserva()
        {
            // Lista que se enviará al frontend
            var lista = new List<ReservaDto>();

            using SqlConnection conn = new SqlConnection(_connectionString);

            // Procedimiento que devuelve todas las reservas junto con el nombre del tour
            SqlCommand cmd = new SqlCommand("Reserva_Listar", conn);
            cmd.CommandType = CommandType.StoredProcedure;

            await conn.OpenAsync();

            // SqlDataReader permite leer fila por fila lo que devuelve el procedimiento
            SqlDataReader reader = await cmd.ExecuteReaderAsync();

            // Mientras haya registros en la respuesta
            while (await reader.ReadAsync())
            {
                // Se mapea manualmente cada columna a un DTO
                // Esto da más control y evita exponer entidades
                lista.Add(new ReservaDto
                {
                    IdReserva = Convert.ToInt32(reader["Id_Reserva"]),
                    Nombre = reader["Nombre"]?.ToString() ?? "",
                    Correo = reader["Correo"]?.ToString() ?? "",
                    FechaReserva = Convert.ToDateTime(reader["Fecha_Reserva"]),
                    CantPersonas = Convert.ToInt32(reader["Cant_Personas"]),
                    NombreTour = reader["NombreTour"]?.ToString() ?? ""
                });
            }

            // Se devuelve la lista completa al controlador
            return lista;
        }

        // MÉTODO: DeleteReserva
        // FUNCIÓN: Eliminar una reserva por ID
        public async Task<int> DeleteReserva(int id)
        {
            using SqlConnection conn = new SqlConnection(_connectionString);
            using SqlCommand cmd = new SqlCommand("Reserva_Eliminar", conn);

            cmd.CommandType = CommandType.StoredProcedure;

            // Se envía el ID de la reserva que se quiere eliminar
            cmd.Parameters.AddWithValue("@Id_Reserva", id);

            await conn.OpenAsync();
            await cmd.ExecuteNonQueryAsync();

            // Retornar 1 indica que la eliminación se ejecutó
            return 1;
        }


        // MÉTODO: UpdateReserva
        // FUNCIÓN: Actualizar una reserva existente
        public async Task<int> UpdateReserva(int id, ReservaDto modelo)
        {
            using SqlConnection conn = new SqlConnection(_connectionString);
            using SqlCommand cmd = new SqlCommand("Reserva_Actualizar", conn);

            cmd.CommandType = CommandType.StoredProcedure;

            // El ID viene por la URL, no del formulario
            cmd.Parameters.AddWithValue("@IdReserva", id);

            // Datos nuevos que reemplazarán los actuales
            cmd.Parameters.AddWithValue("@Nombre", modelo.Nombre);
            cmd.Parameters.AddWithValue("@Correo", modelo.Correo);
            cmd.Parameters.AddWithValue("@FechaReserva", modelo.FechaReserva);
            cmd.Parameters.AddWithValue("@CantidadPersonas", modelo.CantPersonas);
            cmd.Parameters.AddWithValue("@IdTour", modelo.IdTour);

            await conn.OpenAsync();
            await cmd.ExecuteNonQueryAsync();

            return 1;
        }


        // MÉTODO: GetReservaById
        // FUNCIÓN: Obtener una reserva específica para edición
        public async Task<ReservaEditarDto?> GetReservaById(int id)
        {
            // Aquí se usa Entity Framework porque:
            // - Es una consulta simple
            // - No requiere lógica compleja en SQL
            // - Facilita el mapeo directo al DTO
            return await _context.Reservas
                .Where(r => r.IdReserva == id)
                .Select(r => new ReservaEditarDto
                {
                    IdReserva = r.IdReserva,
                    Nombre = r.Nombre,
                    Correo = r.Correo,
                    FechaReserva = r.FechaReserva,
                    CantPersonas = r.CantPersonas,
                    IdTour = r.IdTour
                })
                .FirstOrDefaultAsync();
        }
    }
}
