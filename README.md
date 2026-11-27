# Spa Alpha Recovery — Luxury Wellness & Thermal Sanctuary

Sitio web oficial premium para **Spa Alpha Recovery**, diseñado y construido con los más altos estándares de UI/UX, dirección estética editorial y principios de interacción física (Emil Kowalski).

## 1. Características Principales

- **Hero Cinematográfico**: Integración de fotografía central (`Imagenes/Hero.png`) con composición a pantalla completa (100svh), scrims multidireccionales para legibilidad y conservación del jacuzzi turquesa con ambientación de velas.
- **Navbar Flotante & Dinámica**: Efecto frosted glass (`backdrop-filter: blur(20px)`), elevación y compresión automática al scroll, logotipo vectorial monograma y menú responsive tipo drawer.
- **Servicios Exclusivos**:
  - Jacuzzi Premium Hidrotermal
  - Sauna Finlandés en Madera de Cedro
  - Zona de Descanso & Relajación Zen
  - Masajes Terapéuticos con Piedras Volcánicas
  - Modales interactivos de detalle para cada servicio con sus beneficios y llamada directa a reserva.
- **Instalaciones & ¿Por qué elegirnos?**: Diseño asimétrico con reproductor interactivo de causticas de agua y frecuencias armónicas binaurales (Web Audio API a 432Hz).
- **Carrusel de Testimonios**: Slider interactivo con soporte táctil, rotación automática, controles y calificaciones por estrellas.
- **Motor de Reservaciones**: Modal inteligente con selector de servicio, fecha, horario sugerido, invitados y enlace directo a WhatsApp para confirmación personalizada inmediata.
- **Responsive & Accesible**: Adaptación fluida en desktop, laptops, tablets y smartphones. Cumple con estándares de contraste y soporte de `prefers-reduced-motion`.

## 2. Puesta en Marcha

Para iniciar el servidor local de desarrollo:

```bash
# Con Python
python -m http.server 3000

# O simplemente abre index.html directamente en cualquier navegador moderno.
```

Visita `http://localhost:3000` en tu navegador.

## 4. Canales Oficiales Integrados

- **WhatsApp Concierge:** [+52 1 55 6530 4354](https://wa.me/5215565304354)
- **Dirección Oficial:** S. Marqueña Manzana 003, Benito Juárez, 57000 Cdad. Nezahualcóyotl, Méx.
- **Horario:** Abierto las 24 Horas (Sesiones privadas con reservación previa)
- **Google Maps:** [Spa Alpha Recovery en Google Maps](https://www.google.com/maps/place/Spa+Alpha+Recovery/@19.3915316,-99.0000679,15z/data=!4m6!3m5!1s0x85d1e378a3d94efb:0xf5870b9007e53227!8m2!3d19.3900743!4d-98.9934268!16s%2Fg%2F11nqwxcr5p)
- **Instagram:** [@alpha_recovery_](https://www.instagram.com/alpha_recovery_/)
- **TikTok:** [@alpha.recovery1](https://www.tiktok.com/@alpha.recovery1)
- **Facebook:** [Spa Alpha Recovery](https://www.facebook.com/profile.php?id=61595113247588&locale=es_LA)

```
Alpha Recovery/
├── DESIGN.md               # Sistema de diseño, tokens, tipografía y movimiento
├── index.html              # Estructura semántica HTML5
├── styles.css              # Hoja de estilos con variables CSS y responsive
├── main.js                 # Lógica interactiva, carrusel, modales y audio
├── package.json            # Metadatos del proyecto y scripts
├── README.md               # Documentación general
└── Imagenes/
    ├── Logo.jpg            # Logotipo oficial retroiluminado en relieve 3D
    ├── Hero.png            # Recurso visual principal del Hero
    ├── Jacuzzi.jpg         # Fotografía de alta resolución para Jacuzzi
    ├── Sauna.jpg           # Fotografía de sauna finlandés en cedro
    ├── ZonaDescanso.jpg    # Fotografía de tumbonas y sala de relajación
    ├── Masajes.jpg         # Fotografía de cabina de masajes con piedras calientes
    └── Instalaciones.jpg   # Fotografía panorámica de instalaciones
```
