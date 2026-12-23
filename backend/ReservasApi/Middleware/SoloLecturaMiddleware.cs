namespace ReservasApi.Middleware;

// Modo de solo lectura para la demo pública. Con API_SOLO_LECTURA=true, toda solicitud cuyo
// método no sea GET, HEAD u OPTIONS recibe 405 antes del ruteo: nunca llega al controlador ni
// a la base. Usa una lista de métodos permitidos, así que también rechaza PATCH, TRACE o
// métodos inventados. Las rutas, los campos y los formatos de la API no cambian.
// HEAD y OPTIONS pasan para que los resuelva el framework (hoy las rutas responden 405), pero
// la respuesta bloqueada solo anuncia GET, el único método que la API acepta en este modo.
public sealed class SoloLecturaMiddleware
{
    public const string ClaveConfiguracion = "API_SOLO_LECTURA";
    public const string MetodoDisponible = "GET";
    public const string Mensaje = "La API de esta demo es de solo lectura.";

    private readonly RequestDelegate _siguiente;

    public SoloLecturaMiddleware(RequestDelegate siguiente)
    {
        _siguiente = siguiente;
    }

    // Sin valor equivale a false (local y QA). Un valor que no sea true/false detiene el
    // arranque: un error de tipeo en producción no debe dejar la API abierta en silencio.
    public static bool EstaActivado(IConfiguration configuracion)
    {
        var valor = configuracion[ClaveConfiguracion];

        if (string.IsNullOrWhiteSpace(valor))
        {
            return false;
        }

        if (bool.TryParse(valor.Trim(), out var activado))
        {
            return activado;
        }

        throw new InvalidOperationException(
            $"{ClaveConfiguracion} debe ser 'true' o 'false'.");
    }

    public static bool EsLectura(string metodo) =>
        HttpMethods.IsGet(metodo)
        || HttpMethods.IsHead(metodo)
        || HttpMethods.IsOptions(metodo);

    public async Task InvokeAsync(HttpContext contexto)
    {
        if (EsLectura(contexto.Request.Method))
        {
            await _siguiente(contexto);
            return;
        }

        contexto.Response.StatusCode = StatusCodes.Status405MethodNotAllowed;
        contexto.Response.Headers.Allow = MetodoDisponible;
        await contexto.Response.WriteAsJsonAsync(new { error = Mensaje });
    }
}

public static class SoloLecturaExtensions
{
    // Registra el middleware solo si la configuración lo activa.
    public static IApplicationBuilder UseSoloLectura(
        this IApplicationBuilder app,
        IConfiguration configuracion)
    {
        return SoloLecturaMiddleware.EstaActivado(configuracion)
            ? app.UseMiddleware<SoloLecturaMiddleware>()
            : app;
    }
}
