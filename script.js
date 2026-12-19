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
            const motivo = document.getElementById('input-motivo').value.trim();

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
                    const mensaje = `¡Hola equipo de NeuroFit! 🧠💪 Acabo de registrar mis datos en la web. Mi nombre es ${nombre}. Me gustaría coordinar una cita. Mi motivo de consulta o dolencia principal es: ${motivo}.`;
                    
                    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
                    window.open(urlWhatsApp, '_blank');
                } else if (response.status === 400) {
                    // La API devuelve { mensaje, errores: { campo: "detalle" } } cuando falla la validación
                    const error = await response.json().catch(() => null);
                    const detalles = error && error.errores ? Object.values(error.errores) : [];
                    alert('Revisa los datos del formulario:\n\n- ' + (detalles.length ? detalles.join('\n- ') : 'Datos inválidos'));
                } else {
                    alert('Hubo un problema al registrar sus datos. Por favor, intente nuevamente.');
                }
            } catch (error) {
                console.error('Error al enviar el formulario:', error);
                alert('Hubo un problema de conexión con el servidor. Por favor, intente de nuevo más tarde.');
            }
        });
    }

    // 5. Lógica interactiva del Chatbot
    const chatContainer = document.querySelector('#chatbot-window .overflow-y-auto');
    const chatOptions = document.querySelectorAll('#chatbot-window span.cursor-pointer');

    if (chatContainer && chatOptions.length > 0) {
        // Función para agregar mensaje del bot
        function addBotMessage(text) {
            const messageDiv = document.createElement('div');
            // Clases de Tailwind para mensaje del bot
            messageDiv.className = 'bg-white text-gray-800 p-3 rounded-tr-xl rounded-bl-xl rounded-br-xl text-sm w-4/5 self-start shadow-sm border border-gray-100 opacity-0 transform translate-y-4 transition-all duration-300';
            messageDiv.textContent = text;
            
            chatContainer.appendChild(messageDiv);
            
            // Hacer scroll hacia abajo suavemente
            chatContainer.scrollTo({
                top: chatContainer.scrollHeight,
                behavior: 'smooth'
            });
            
            // Efecto de aparición
            setTimeout(() => {
                messageDiv.classList.remove('opacity-0', 'translate-y-4');
            }, 50);
        }

        // Función para agregar mensaje del usuario
        function addUserMessage(text) {
            const messageDiv = document.createElement('div');
            // Clases de Tailwind para mensaje del usuario
            messageDiv.className = 'bg-brand-light text-white p-3 rounded-tl-xl rounded-bl-xl rounded-br-xl text-sm w-4/5 self-end shadow-sm opacity-0 transform translate-y-4 transition-all duration-300';
            messageDiv.textContent = text;
            
            chatContainer.appendChild(messageDiv);
            chatContainer.scrollTo({
                top: chatContainer.scrollHeight,
                behavior: 'smooth'
            });
            
            setTimeout(() => {
                messageDiv.classList.remove('opacity-0', 'translate-y-4');
            }, 50);
        }

        // Asignar eventos a las opciones predefinidas
        chatOptions.forEach(option => {
            option.addEventListener('click', function() {
                const optionText = this.textContent;
                
                // Mostrar lo que el usuario seleccionó
                addUserMessage(optionText);
                
                // Simular tiempo de escritura del bot
                setTimeout(() => {
                    if (optionText.includes('1. Horarios')) {
                        addBotMessage('Atendemos de lunes a sábado de 8:00 a.m. a 8:00 p.m. Los domingos permanecemos cerrados.');
                    } else if (optionText.includes('2. Ubicación')) {
                        addBotMessage('Nos encontramos en Amazonas 257, San Juan de Lurigancho 15404, Lima.');
                    } else if (optionText.includes('3. Precios de Terapia')) {
                        addBotMessage('Nuestros precios varían según la evaluación inicial. Por favor, agenda una cita en el formulario para darte un presupuesto exacto.');
                    }
                }, 700);
            });
        });
    }
});