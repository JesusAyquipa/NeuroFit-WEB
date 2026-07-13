document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Efecto de la cabecera al hacer scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Lógica del Menú Móvil (Hamburguesa)
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-item');
    const menuIcon = mobileMenu.querySelector('i');

    mobileMenu.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        // Cambiar icono de hamburguesa a la "X"
        if(navLinks.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Cerrar el menú automáticamente al hacer clic en un enlace (ideal para one-page)
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navLinks.classList.remove('active');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        });
    });

    // 3. Animaciones al hacer scroll (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    // 4. Lógica del formulario de citas
    const formularioCita = document.getElementById('formulario-cita');
    if (formularioCita) {
        formularioCita.addEventListener('submit', async function(e) {
            e.preventDefault();

            // Capturar valores
            const nombre = document.getElementById('input-nombre').value.trim();
            const apellidos = document.getElementById('input-apellidos').value.trim();
            const dni = document.getElementById('input-dni').value.trim();
            const celular = document.getElementById('input-celular').value.trim();
            const correo = document.getElementById('input-correo').value.trim();

            // Crear objeto JSON
            const payload = {
                nombre: nombre,
                apellidos: apellidos,
                dni: dni,
                telefono: celular,
                correo: correo
            };

            try {
                // Enviar a backend
                const response = await fetch('http://localhost:8080/api/pacientes', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                if (response.ok) {
                    formularioCita.reset();

                    const numeroWhatsApp = '51986785075';
                    const mensaje = `¡Hola equipo de NeuroFit! 🧠💪 Acabo de registrar mis datos en la página web. Mi nombre es ${nombre} ${apellidos}. Me gustaría coordinar el horario para mi cita, por favor.`;
                    
                    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
                    window.open(urlWhatsApp, '_blank');
                } else {
                    alert('Hubo un problema al registrar sus datos. Por favor, intente nuevamente.');
                }
            } catch (error) {
                console.error('Error al enviar el formulario:', error);
                alert('Hubo un problema de conexión con el servidor. Por favor, intente de nuevo más tarde.');
            }
        });
    }
});