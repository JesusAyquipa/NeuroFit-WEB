# NeuroFit Web

Sitio web responsivo de **NeuroFit**, un centro de psicología, terapia física y rehabilitación. Presenta los servicios y especialistas del centro y permite que un paciente registre sus datos para agendar una cita. Consume la API REST [NeuroFit-API](https://github.com/JesusAyquipa/NeuroFit-API).

## Tecnologías

- **HTML5, CSS3 y JavaScript** (sin frameworks)
- **Tailwind CSS** (vía CDN) y **Font Awesome**
- Consumo de API REST con **Fetch API**

## Funcionalidades

- **Landing page responsiva** con menú móvil, video de portada y animaciones al hacer scroll.
- Secciones de **nosotros, especialidades, especialistas, promociones y ubicación**.
- **Formulario de reserva de citas**: envía los datos del paciente (nombre, apellidos, DNI, celular y correo) a la API con `POST /api/pacientes` y, si el registro es exitoso, abre WhatsApp con un mensaje listo para coordinar el horario.
- Manejo de errores de conexión con el servidor.

## Cómo ejecutarlo

1. Levanta la API siguiendo las instrucciones de [NeuroFit-API](https://github.com/JesusAyquipa/NeuroFit-API) (queda en `http://localhost:8080`).
2. Abre este proyecto con un servidor local, por ejemplo la extensión **Live Server** de VS Code (`http://127.0.0.1:5500`).
3. Completa el formulario de la sección **Agenda** para registrar un paciente.

## Estructura

```text
NeuroFit-WEB/
├── index.html   ← Estructura y secciones del sitio
├── style.css    ← Estilos propios
├── script.js    ← Menú, animaciones y envío del formulario a la API
├── imagenes/
└── videos/
```

## Autor

**Jesus Francisco Ayquipa Ayquipa** · [GitHub](https://github.com/JesusAyquipa)
