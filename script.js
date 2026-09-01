// ==========================================================
// CONFIGURACIÓN Y FUNCIONES DEL SITIO WEB
// ==========================================================

// Configuración de Tailwind compartida por todas las páginas.
tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "primary-container": "#936f00",
                        "on-tertiary-container": "#faffe7",
                        "surface-bright": "#fff8f1",
                        "secondary-fixed": "#ffdbc8",
                        "secondary": "#7c563e",
                        "surface-container-low": "#fbf2e7",
                        "on-primary": "#ffffff",
                        "error": "#ba1a1a",
                        "secondary-container": "#fdcaac",
                        "on-surface-variant": "#4e4635",
                        "inverse-on-surface": "#f8f0e5",
                        "on-secondary": "#ffffff",
                        "surface-container": "#f5ede2",
                        "surface-variant": "#e9e1d7",
                        "background": "#fff8f1",
                        "inverse-surface": "#343029",
                        "on-primary-fixed": "#251a00",
                        "secondary-fixed-dim": "#eebc9f",
                        "error-container": "#ffdad6",
                        "surface": "#fff8f1",
                        "on-error-container": "#93000a",
                        "on-primary-container": "#fffbff",
                        "outline": "#807663",
                        "tertiary": "#4f6328",
                        "tertiary-container": "#677c3e",
                        "surface-container-lowest": "#ffffff",
                        "on-error": "#ffffff",
                        "tertiary-fixed": "#d4eca2",
                        "on-secondary-fixed-variant": "#613f29",
                        "primary": "#745800",
                        "on-secondary-container": "#79533c",
                        "surface-tint": "#775a00",
                        "on-primary-fixed-variant": "#5a4300",
                        "primary-fixed-dim": "#f0c049",
                        "surface-container-highest": "#e9e1d7",
                        "surface-container-high": "#efe7dc",
                        "inverse-primary": "#f0c049",
                        "on-secondary-fixed": "#2f1503",
                        "outline-variant": "#d2c5af",
                        "on-surface": "#1e1b15",
                        "on-tertiary": "#ffffff",
                        "on-tertiary-fixed": "#141f00",
                        "tertiary-fixed-dim": "#b8cf88",
                        "on-background": "#1e1b15",
                        "on-tertiary-fixed-variant": "#3b4d14",
                        "surface-dim": "#e0d9ce",
                        "primary-fixed": "#ffdf9a",
                        // Injected Custom Colors
                        "nazz-gold": "#ac8303",
                        "nazz-brown": "#51311c",
                         "olive-green": "#4a5d23"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "stack-md": "16px",
                        "stack-sm": "8px",
                        "gutter": "24px",
                        "margin-desktop": "64px",
                        "margin-mobile": "24px",
                        "stack-lg": "48px"
                    },
                    "fontFamily": {
                        "headline-md": ["Literata"],
                        "headline-lg": ["Literata"],
                        "headline-lg-mobile": ["Literata"],
                        "display-decorative": ["Epilogue"],
                        "body-lg": ["Literata"],
                        "body-md": ["Literata"],
                        "label-caps": ["Work Sans"],
                        "handwriting": ["Caveat", "cursive"]
                    },
                    "fontSize": {
                        "headline-md": ["32px", { "lineHeight": "40px", "fontWeight": "500" }],
                        "headline-lg": ["48px", { "lineHeight": "56px", "fontWeight": "600" }],
                        "headline-lg-mobile": ["32px", { "lineHeight": "40px", "fontWeight": "600" }],
                        "display-decorative": ["84px", { "lineHeight": "90px", "letterSpacing": "-0.02em", "fontWeight": "300" }],
                        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.1em", "fontWeight": "600" }]
                    }
                }
            }
        }


// ==========================================================
// INTERACCIONES EXTRAÍDAS DE index.html — BLOQUE 1
// ==========================================================
document.addEventListener("DOMContentLoaded", () => {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fill');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.animated-bar').forEach(bar => {
            observer.observe(bar);
        });
    });

// ==========================================================
// INTERACCIONES EXTRAÍDAS DE proyectos.html — BLOQUE 1
// ==========================================================
// Simple scroll reveal script (lightweight interaction)
        document.addEventListener('DOMContentLoaded', () => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = 1;
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.1 });

            document.querySelectorAll('article').forEach((el) => {
                el.style.opacity = 0;
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                observer.observe(el);
            });
            
            // Skill Bar Animation Observer
            const barObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.width = entry.target.getAttribute('data-target') || '100%';
                    }
                });
            }, { threshold: 0.1 });

            document.querySelectorAll('.skill-bar-fill').forEach((el) => {
                barObserver.observe(el);
            });
        });

// ==========================================================
// INTERACCIONES EXTRAÍDAS DE sobremi.html — BLOQUE 1
// ==========================================================
document.addEventListener("DOMContentLoaded", () => {
        const progressBars = document.querySelectorAll('.progress-bar');
        const revealTexts = document.querySelectorAll('.reveal-text');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // observer.unobserve(entry.target); // Keep observing if you want them to animate again on scroll up, otherwise leave uncommented to animate only once
                }
            });
        }, { threshold: 0.1 });

        progressBars.forEach(bar => {
            observer.observe(bar);
        });
        
        revealTexts.forEach(text => {
            observer.observe(text);
        });

        // Simple Parallax
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;
            
            document.querySelectorAll('.parallax').forEach(el => {
                const speed = parseFloat(el.getAttribute('data-speed')) || 0.05;
                el.style.transform = `translate(${x * speed * 100}px, ${y * speed * 100}px)`;
            });
        });
    });

// ==========================================================
// INTERACCIONES EXTRAÍDAS DE contacto.html — BLOQUE 1
// ==========================================================
document.addEventListener("DOMContentLoaded", function() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fill');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.animated-bar').forEach((bar) => {
            observer.observe(bar);
        });
    });


// ==========================================================
// NAVEGACIÓN Y DETALLES GLOBALES
// ==========================================================
document.addEventListener('DOMContentLoaded', () => {
    // Marca visualmente los enlaces internos cuando se pulsa sobre ellos.
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
        link.addEventListener('click', () => {
            link.setAttribute('aria-current', 'page');
        });
    });

    // Botones que tengan data-link pueden funcionar como enlaces sin repetir JS.
    document.querySelectorAll('[data-link]').forEach(element => {
        element.addEventListener('click', () => {
            const destination = element.dataset.link;
            if (destination) window.location.href = destination;
        });
    });
});
