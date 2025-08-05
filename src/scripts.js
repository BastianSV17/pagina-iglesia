// Agregar al final del archivo HTML, antes del cierre de </body>
document.addEventListener('DOMContentLoaded', function () {
    // Datos de los ministerios
    const ministeriosData = {
        alabanza: {
            titulo: "Ministerio de Alabanza",
            lider: "Carlos Mendoza",
            contacto: "+591 123-4567",
            email: "alabanza@iglesiamayorazgo.org",
            descripcion: "Nuestro ministerio de alabanza está dedicado a dirigir la adoración en todos los servicios. Buscamos músicos, cantantes y cualquier persona con corazón de adorador.",
            requisitos: [
                "Corazón de adorador",
                "Conocimientos básicos de música (deseable)",
                "Compromiso con los ensayos",
                "Disponibilidad para servicios"
            ],
            horarios: "Ensayos: Jueves 8:00 PM",
            imagen: "img/img_12.png"
        },
        mujeres: {
            titulo: "Ministerio de Mujeres",
            lider: "Ana Rodriguez",
            contacto: "+591 123-4568",
            email: "mujeres@iglesiamayorazgo.org",
            descripcion: "Ministerio dedicado al crecimiento espiritual de las mujeres através de estudios bíblicos, oración y actividades de compañerismo.",
            requisitos: [
                "Ser mujer creyente",
                "Deseo de crecer espiritualmente",
                "Compromiso con las reuniones",
                "Corazón de servicio"
            ],
            horarios: "Reuniones: Viernes 7:00 PM",
            imagen: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400"
        },
        varones: {
            titulo: "Ministerio de Varones",
            lider: "Miguel Santos",
            contacto: "+591 123-4569",
            email: "varones@iglesiamayorazgo.org",
            descripcion: "Ministerio masculino enfocado en formar hombres de Dios, líderes en sus hogares y comunidad.",
            requisitos: [
                "Ser varón creyente",
                "Compromiso con el crecimiento espiritual",
                "Deseo de ser líder",
                "Disponibilidad mensual"
            ],
            horarios: "Reuniones: Último viernes del mes",
            imagen: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=400"
        },
        misiones: {
            titulo: "Ministerio de Misiones",
            lider: "Pastor David González",
            contacto: "+591 123-4570",
            email: "misiones@iglesiamayorazgo.org",
            descripcion: "Ministerio evangelístico que lleva el mensaje de salvación a nuestra comunidad y regiones necesitadas.",
            requisitos: [
                "Corazón evangelístico",
                "Disponibilidad para salidas",
                "Compromiso con la obra misionera",
                "Preparación bíblica básica"
            ],
            horarios: "Actividades programadas semanalmente",
            imagen: "img/img_8.png"
        },
        multimedia: {
            titulo: "Ministerio de Multimedia",
            lider: "Roberto Tech",
            contacto: "+591 123-4571",
            email: "multimedia@iglesiamayorazgo.org",
            descripcion: "Ministerio técnico encargado del sonido, video, transmisiones en vivo y equipos audiovisuales.",
            requisitos: [
                "Conocimientos técnicos básicos",
                "Disponibilidad para servicios",
                "Responsabilidad con equipos",
                "Corazón de servicio"
            ],
            horarios: "Servicio: Todos los cultos y eventos",
            imagen: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400"
        },
        jovenes: {
            titulo: "Ministerio de Jóvenes",
            lider: "Pastor David González",
            contacto: "+591 123-4572",
            email: "jovenes@iglesiamayorazgo.org",
            descripcion: "Ministerio juvenil con actividades dinámicas, enseñanza relevante y compañerismo para jóvenes de 13 a 30 años.",
            requisitos: [
                "Edad entre 13-30 años",
                "Deseo de crecer en Cristo",
                "Participación activa",
                "Corazón de compañerismo"
            ],
            horarios: "Reuniones: Sábados 7:00 PM",
            imagen: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400"
        },
        ujieres: {
            titulo: "Ministerio de Ujieres",
            lider: "Carmen López",
            contacto: "+591 123-4573",
            email: "ujieres@iglesiamayorazgo.org",
            descripcion: "Ministerio de servicio que da la bienvenida, orienta y asiste a todos los visitantes y congregantes.",
            requisitos: [
                "Corazón de servicio",
                "Buena presentación personal",
                "Amabilidad y cortesía",
                "Puntualidad en servicios"
            ],
            horarios: "Servicio: Todos los cultos y eventos",
            imagen: "img/img_3.png"
        },
        oansa: {
            titulo: "Ministerio OANSA/Niños",
            lider: "Maestra Sandra Pérez",
            contacto: "+591 123-4574",
            email: "oansa@iglesiamayorazgo.org",
            descripcion: "Ministerio infantil con enseñanza bíblica, actividades recreativas y formación de valores cristianos para niños de 3 a 12 años.",
            requisitos: [
                "Amor por los niños",
                "Paciencia y dedicación",
                "Conocimiento bíblico básico",
                "Compromiso con la enseñanza"
            ],
            horarios: "Reuniones: Sábados 3:00-5:00 PM",
            imagen: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400"
        }
    };

    // Función para abrir modal
    function abrirModal(ministerioId) {
        const data = ministeriosData[ministerioId];
        if (!data) return;

        const modalHtml = `
            <div class="modal fade" id="modal${ministerioId}" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header bg-warning">
                            <h5 class="modal-title text-dark fw-bold">${data.titulo}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="row">
                                <div class="col-md-4">
                                    <img src="${data.imagen}" class="img-fluid rounded mb-3" alt="${data.titulo}">
                                    <div class="text-center">
                                        <h6 class="text-warning">Líder del Ministerio</h6>
                                        <p class="fw-bold">${data.lider}</p>
                                        <p><i class="fas fa-phone me-2"></i>${data.contacto}</p>
                                        <p><i class="fas fa-envelope me-2"></i>${data.email}</p>
                                        <p class="text-warning"><i class="fas fa-clock me-2"></i>${data.horarios}</p>
                                    </div>
                                </div>
                                <div class="col-md-8">
                                    <h6 class="text-warning">Acerca del Ministerio</h6>
                                    <p>${data.descripcion}</p>
                                    
                                    <h6 class="text-warning mt-4">Requisitos para Participar</h6>
                                    <ul class="list-unstyled">
                                        ${data.requisitos.map(req => `<li><i class="fas fa-check text-warning me-2"></i>${req}</li>`).join('')}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <a href="https://wa.me/591${data.contacto.replace(/[^0-9]/g, '')}" class="btn btn-success" target="_blank">
                                <i class="fab fa-whatsapp me-2"></i>Contactar por WhatsApp
                            </a>
                            <a href="mailto:${data.email}" class="btn btn-warning">
                                <i class="fas fa-envelope me-2"></i>Enviar Email
                            </a>
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Eliminar modal existente si existe
        const existingModal = document.getElementById(`modal${ministerioId}`);
        if (existingModal) {
            existingModal.remove();
        }

        // Agregar nuevo modal al DOM
        document.body.insertAdjacentHTML('beforeend', modalHtml);

        // Mostrar modal
        const modal = new bootstrap.Modal(document.getElementById(`modal${ministerioId}`));
        modal.show();
    }

    // Agregar event listeners a las tarjetas de ministerios
    const ministerioCards = document.querySelectorAll('#ministerios .card');
    ministerioCards.forEach((card, index) => {
        const ministerioIds = ['alabanza', 'mujeres', 'varones', 'misiones', 'multimedia', 'jovenes', 'ujieres', 'oansa'];
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            abrirModal(ministerioIds[index]);
        });

        // Agregar efecto hover
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
});