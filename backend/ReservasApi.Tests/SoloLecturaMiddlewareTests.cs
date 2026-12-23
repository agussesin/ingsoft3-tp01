using System.Text.Json;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using ReservasApi.Middleware;

namespace ReservasApi.Tests;

public class SoloLecturaMiddlewareTests
{
    private static DefaultHttpContext CrearContexto(string metodo)
    {
        var contexto = new DefaultHttpContext();
        contexto.Request.Method = metodo;
        contexto.Request.Path = "/api/reservas/1";
        contexto.Response.Body = new MemoryStream();
        return contexto;
    }

    private static IConfiguration Configuracion(string? valor) =>
        new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                [SoloLecturaMiddleware.ClaveConfiguracion] = valor,
            })
            .Build();

    private static async Task<string> LeerCuerpo(HttpContext contexto)
    {
        contexto.Response.Body.Position = 0;
        using var lector = new StreamReader(contexto.Response.Body);
        return await lector.ReadToEndAsync();
    }

    // Arma un pipeline real: UseSoloLectura y, al final, un "controlador" que registra si
    // la solicitud llegó y responde 200.
    private static RequestDelegate CrearPipeline(IConfiguration configuracion, List<string> llegaron)
    {
        var app = new ApplicationBuilder(new ServiceCollection().BuildServiceProvider());
        app.UseSoloLectura(configuracion);
        app.Run(contexto =>
        {
            llegaron.Add(contexto.Request.Method);
            contexto.Response.StatusCode = StatusCodes.Status200OK;
            return Task.CompletedTask;
        });
        return app.Build();
    }

    [Theory]
    [InlineData(null, false)]
    [InlineData("", false)]
    [InlineData("   ", false)]
    [InlineData("false", false)]
    [InlineData("False", false)]
    [InlineData("true", true)]
    [InlineData("TRUE", true)]
    [InlineData(" true ", true)]
    public void EstaActivado_LeeSoloTrueOFalse(string? valor, bool esperado)
    {
        Assert.Equal(esperado, SoloLecturaMiddleware.EstaActivado(Configuracion(valor)));
    }

    [Theory]
    [InlineData("1")]
    [InlineData("si")]
    [InlineData("yes")]
    [InlineData("verdadero")]
    public void EstaActivado_ConValorInvalido_DetieneElArranque(string valor)
    {
        var error = Assert.Throws<InvalidOperationException>(
            () => SoloLecturaMiddleware.EstaActivado(Configuracion(valor)));

        Assert.Contains(SoloLecturaMiddleware.ClaveConfiguracion, error.Message);
    }

    [Theory]
    [InlineData("GET")]
    [InlineData("HEAD")]
    [InlineData("OPTIONS")]
    [InlineData("get")]
    public async Task Lectura_PasaAlSiguiente(string metodo)
    {
        var llamado = false;
        var middleware = new SoloLecturaMiddleware(_ =>
        {
            llamado = true;
            return Task.CompletedTask;
        });
        var contexto = CrearContexto(metodo);

        await middleware.InvokeAsync(contexto);

        Assert.True(llamado);
        Assert.Equal(StatusCodes.Status200OK, contexto.Response.StatusCode);
        Assert.False(contexto.Response.Headers.ContainsKey("Allow"));
    }

    [Theory]
    [InlineData("POST")]
    [InlineData("PUT")]
    [InlineData("PATCH")]
    [InlineData("DELETE")]
    [InlineData("TRACE")]
    [InlineData("CONNECT")]
    [InlineData("PROPFIND")]
    [InlineData("delete")]
    public async Task Escritura_Responde405SinLlegarAlSiguiente(string metodo)
    {
        var llamado = false;
        var middleware = new SoloLecturaMiddleware(_ =>
        {
            llamado = true;
            return Task.CompletedTask;
        });
        var contexto = CrearContexto(metodo);

        await middleware.InvokeAsync(contexto);

        Assert.False(llamado);
        Assert.Equal(StatusCodes.Status405MethodNotAllowed, contexto.Response.StatusCode);
        Assert.Equal("GET", contexto.Response.Headers.Allow.ToString());
        Assert.StartsWith("application/json", contexto.Response.ContentType);

        using var json = JsonDocument.Parse(await LeerCuerpo(contexto));
        Assert.Equal(SoloLecturaMiddleware.Mensaje, json.RootElement.GetProperty("error").GetString());
    }

    [Fact]
    public async Task Escritura_ConCabeceraDeOverride_SigueRechazada()
    {
        var llamado = false;
        var middleware = new SoloLecturaMiddleware(_ =>
        {
            llamado = true;
            return Task.CompletedTask;
        });
        var contexto = CrearContexto("POST");
        contexto.Request.Headers["X-HTTP-Method-Override"] = "GET";

        await middleware.InvokeAsync(contexto);

        Assert.False(llamado);
        Assert.Equal(StatusCodes.Status405MethodNotAllowed, contexto.Response.StatusCode);
    }

    [Fact]
    public async Task UseSoloLectura_Activado_BloqueaEscriturasYDejaPasarLecturas()
    {
        var llegaron = new List<string>();
        var pipeline = CrearPipeline(Configuracion("true"), llegaron);

        var lectura = CrearContexto("GET");
        var escritura = CrearContexto("DELETE");
        await pipeline(lectura);
        await pipeline(escritura);

        Assert.Equal(["GET"], llegaron);
        Assert.Equal(StatusCodes.Status200OK, lectura.Response.StatusCode);
        Assert.Equal(StatusCodes.Status405MethodNotAllowed, escritura.Response.StatusCode);
    }

    [Theory]
    [InlineData(null)]
    [InlineData("false")]
    public async Task UseSoloLectura_Desactivado_DejaPasarTodo(string? valor)
    {
        var llegaron = new List<string>();
        var pipeline = CrearPipeline(Configuracion(valor), llegaron);

        foreach (var metodo in new[] { "GET", "POST", "PUT", "DELETE" })
        {
            var contexto = CrearContexto(metodo);
            await pipeline(contexto);
            Assert.Equal(StatusCodes.Status200OK, contexto.Response.StatusCode);
        }

        Assert.Equal(["GET", "POST", "PUT", "DELETE"], llegaron);
    }

    [Fact]
    public void UseSoloLectura_ConValorInvalido_DetieneElArranque()
    {
        var app = new ApplicationBuilder(new ServiceCollection().BuildServiceProvider());

        Assert.Throws<InvalidOperationException>(() => app.UseSoloLectura(Configuracion("1")));
    }
}
