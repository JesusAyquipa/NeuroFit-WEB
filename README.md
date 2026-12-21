# NeuroFit Web

Sitio web responsivo de **NeuroFit**, un centro de psicología, terapia física y rehabilitación. Presenta los servicios y especialistas del centro y permite que un paciente registre sus datos para agendar una cita. Consume la API REST [NeuroFit-API](https://github.com/JesusAyquipa/NeuroFit-API).

Forma parte de un proyecto full-stack de tres repositorios:

| Repositorio | Qué es |
|-------------|--------|
| [NeuroFit-API](https://github.com/JesusAyquipa/NeuroFit-API) | API REST con Spring Boot 4, PostgreSQL y JWT |
| **NeuroFit-WEB** | Esta web pública donde los pacientes se registran |
| [NeuroFit-Admin](https://github.com/JesusAyquipa/NeuroFit-Admin) | Panel administrativo en React: agenda, citas y pacientes |

## Tecnologías

- **HTML5, CSS3 y JavaScript** (sin frameworks)
- **Tailwind CSS** (vía CDN) y **Font Awesome**
- Consumo de API REST con **Fetch API**

## Funcionalidades

- **Landing page responsiva** con menú móvil, video de portada (con botón para activar/silenciar el sonido) y animaciones al hacer scroll.
- Secciones de **nosotros, especialidades, especialistas (carrusel), promociones y ubicación**.
- **Formulario de reserva de citas**: envía los datos del paciente (nombre, apellidos, DNI, celular y correo) a la API con `POST /api/pacientes`. Si el DNI ya estaba registrado, la API actualiza sus datos de contacto. Si algún dato no pasa la validación de la API, muestra el detalle de cada campo. Tras un registro exitoso, abre WhatsApp con un mensaje listo que incluye el **motivo de consulta**.
- **Chatbot de preguntas frecuentes**: ventana flotante con respuestas sobre horarios, ubicación y precios.
- Botón flotante de **WhatsApp** y manejo de errores de conexión con el servidor.

## Cómo ejecutarlo

1. Levanta la API siguiendo las instrucciones de [NeuroFit-API](https://github.com/JesusAyquipa/NeuroFit-API) (queda en `http://localhost:8080`).
2. Abre este proyecto con un servidor local, por ejemplo la extensión **Live Server** de VS Code (`http://127.0.0.1:5500`). La API solo acepta peticiones desde `localhost` / `127.0.0.1`.
3. Completa el formulario de la sección **Agenda** para registrar un paciente.

## Estructura

```text
NeuroFit-WEB/
├── index.html   ← Estructura y secciones del sitio
├── style.css    ← Estilos propios
├── script.js    ← Menú, animaciones, chatbot y envío del formulario a la API
├── imagenes/
└── videos/
```

## Autor

**Jesus Francisco Ayquipa Ayquipa** · [GitHub](https://github.com/JesusAyquipa)
