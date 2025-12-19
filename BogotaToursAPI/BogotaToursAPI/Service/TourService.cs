using BogotaToursAPI.Models;
using BogotaToursAPI.Models.DTO;
using Microsoft.EntityFrameworkCore;
using Microsoft.Data.SqlClient;
using System.Data;

namespace BogotaToursAPI.Service
{
    // Este servicio se encarga de TODA la lógica relacionada con los tours.
    // El controlador solo llama a estos métodos, pero no sabe cómo se conectan
    // con la base de datos ni qué tecnología se usa internamente.
    public class TourService : ITourService
    {
        // DbContext: se usa cuando las consultas son simples (por ejemplo, buscar por ID)
        private readonly BdBogotaToursContext _context;

        // Cadena de conexión: se usa cuando se trabajan procedimientos almacenados
        private readonly string _connectionString;

        // El constructor recibe las dependencias automáticamente (inyección de dependencias)
        public TourService(BdBogotaToursContext context, IConfiguration config)
        {
            _context = context;
            _connectionString = config.GetConnectionString("conexion")!;
        }


        // MÉTODO: AddTour
        // FUNCIÓN: Crear un nuevo tour en la base de datos
        public async Task<int> AddTour(TourEditarDto modelo)
        {
            // Se usa SqlConnection porque este método trabaja con un PROCEDIMIENTO ALMACENADO.
            // La lógica de inserción está definida en SQL Server.
            using SqlConnection conn = new SqlConnection(_connectionString);

            // Se indica el nombre exacto del procedimiento almacenado
            SqlCommand cmd = new SqlCommand("Tour_Insertar", conn);

            // Se especifica que NO es una consulta SQL normal
            cmd.CommandType = CommandType.StoredProcedure;

            // Se envían al procedimiento los valores que vienen del formulario Angular
            // Cada parámetro debe coincidir con lo que el procedimiento espera
            cmd.Parameters.AddWithValue("@Nombre", modelo.Nombre);
            cmd.Parameters.AddWithValue("@Descripcion", modelo.Descripcion);
            cmd.Parameters.AddWithValue("@PrecioPersona", modelo.PrecioPersona);

            // Se abre la conexión a la base de datos
            await conn.OpenAsync();

            // ExecuteNonQuery se usa cuando solo se ejecuta una acción (INSERT),
            // y no se espera ningún resultado de vuelta
            await cmd.ExecuteNonQueryAsync();

            // Se retorna 1 para indicar que la operación se ejecutó correctamente.
            // El controlador interpreta este valor.
            return 1;
        }


        // MÉTODO: AllTour
        // FUNCIÓN: Obtener la lista completa de tours
        public async Task<List<TourEditarDto>> AllTour()
        {
            // Lista que se enviará al frontend (Angular)
            var lista = new List<TourEditarDto>();

            using SqlConnection conn = new SqlConnection(_connectionString);

            // Procedimiento almacenado que devuelve todos los tours
            SqlCommand cmd = new SqlCommand("Tour_Listar", conn);
            cmd.CommandType = CommandType.StoredProcedure;

            // Se abre la conexión
            await conn.OpenAsync();

            // SqlDataReader permite leer los resultados fila por fila
            using SqlDataReader dr = await cmd.ExecuteReaderAsync();

            // Mientras existan registros devueltos por el procedimiento
            while (await dr.ReadAsync())
            {
                // Se mapea manualmente cada columna a un DTO.
                // Esto evita exponer directamente la entidad Tour
                lista.Add(new TourEditarDto
                {
                    IdTour = dr.GetInt32(dr.GetOrdinal("Id_tour")),
                    Nombre = dr.GetString(dr.GetOrdinal("Nombre")),
                    Descripcion = dr.GetString(dr.GetOrdinal("Descripcion")),
                    PrecioPersona = dr.GetInt32(dr.GetOrdinal("PrecioPersona"))
                });
            }

            // Se devuelve la lista completa al controlador
            return lista;
        }


        // MÉTODO: UpdateTour
        // FUNCIÓN: Actualizar un tour existente
        public async Task<int> UpdateTour(int id, TourEditarDto modelo)
        {
            // Se usa un procedimiento almacenado para mantener la lógica en SQL
            using SqlConnection conn = new SqlConnection(_connectionString);
            using SqlCommand cmd = new SqlCommand("Tour_Actualizar", conn);

            cmd.CommandType = CommandType.StoredProcedure;

            // El ID del tour viene por la URL, no por el formulario
            cmd.Parameters.AddWithValue("@Id_tour", id);

            // Estos valores reemplazarán los datos actuales del tour
            cmd.Parameters.AddWithValue("@Nombre", modelo.Nombre);
            cmd.Parameters.AddWithValue("@Descripcion", modelo.Descripcion);
            cmd.Parameters.AddWithValue("@PrecioPersona", modelo.PrecioPersona);

            // Se abre la conexión
            await conn.OpenAsync();

            // ExecuteNonQuery devuelve el número de filas afectadas.
            // Si devuelve 0, significa que el ID no existía.
            return await cmd.ExecuteNonQueryAsync();
        }


        // MÉTODO: GetTourById
        // FUNCIÓN: Obtener un tour específico para edición
        public async Task<TourEditarDto?> GetTourById(int id)
        {
            // Aquí se usa Entity Framework porque:
            // - Es una consulta simple
            // - No se requiere lógica compleja
            // - Facilita el mapeo directo al DTO
            return await _context.Tours
                .Where(t => t.IdTour == id)
                .Select(t => new TourEditarDto
                {
                    IdTour = t.IdTour,
                    Nombre = t.Nombre,
                    Descripcion = t.Descripcion ?? string.Empty,
                    PrecioPersona = t.PrecioPersona
                })
                .FirstOrDefaultAsync();
        }


        // MÉTODO: DeleteTour
        // FUNCIÓN: Eliminar un tour por su ID
        public async Task<int> DeleteTour(int id)
        {
            using SqlConnection conn = new SqlConnection(_connectionString);
            using SqlCommand cmd = new SqlCommand("Tour_Eliminar", conn);

            cmd.CommandType = CommandType.StoredProcedure;

            // Se envía el ID del tour que se desea eliminar
            cmd.Parameters.AddWithValue("@Id_tour", id);

            await conn.OpenAsync();
            await cmd.ExecuteNonQueryAsync();

            // Se retorna el ID como confirmación de la operación
            return id;
        }
    }
}
