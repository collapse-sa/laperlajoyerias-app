import React, { useEffect, useState } from "react";
import "./laperla.css";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Joyería", href: "#categorias" },
  { label: "Colecciones", href: "#colecciones" },
  { label: "Sucursales", href: "#sucursales" },
];

const topbarItems = [
  "Envío gratis desde $990",
  "Compra online o en sucursal",
  "Atención personalizada",
];

const categories = [
  {
    title: "Aretes",
    subtitle: "Piezas luminosas para todos los días.",
    alt: "Aretes dorados sobre una superficie clara de joyería",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Collares",
    subtitle: "Diseños delicados con presencia premium.",
    alt: "Collar fino de oro con detalle elegante",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Anillos",
    subtitle: "Colecciones modernas y atemporales.",
    alt: "Anillos de joyería fina con acabado dorado",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85",
  },
];

const featuredProducts = [
  {
    name: "Pulsera Perla Dorada",
    price: "$899 MXN",
    alt: "Pulsera dorada fina con detalle de perla",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Aretes Aura",
    price: "$649 MXN",
    alt: "Aretes elegantes en tono dorado",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Anillo Signature",
    price: "$749 MXN",
    alt: "Anillo premium con gema sobre fondo neutro",
    image:
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Collar Eclipse",
    price: "$1,090 MXN",
    alt: "Collar dorado delicado de joyería fina",
    image:
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=85",
  },
];

const benefits = [
  {
    title: "Envíos a todo México",
    text: "Mensajes claros de cobertura y tiempos de entrega.",
  },
  {
    title: "Pagos seguros",
    text: "Confianza visible desde el primer recorrido.",
  },
  {
    title: "Asesoría personalizada",
    text: "Acompañamiento para elegir piezas especiales.",
  },
  {
    title: "Recoge en sucursal",
    text: "Una compra flexible entre tienda física y digital.",
  },
];

const mapsQuery =
  "Av. Leones #2864 Local 7, Cumbres 4to Sector, Monterrey, Nuevo León";
const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&output=embed`;
const mapsOpenUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;

function Reveal({ children, className = "", as: Component = "div" }) {
  return <Component className={`lp-reveal ${className}`}>{children}</Component>;
}

export default function LaPerlaUnifiedRedesign() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll(".lp-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="lp-page">
      <div className="lp-topbar" aria-label="Beneficios de compra">
        <div className="lp-container lp-topbar-inner">
          {topbarItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      <header className="lp-header">
        <div className="lp-container lp-header-inner">
          <a className="lp-logo" href="#inicio" onClick={closeMenu} aria-label="La Perla inicio">
            <span>Propuesta de rediseño</span>
            <strong>La Perla</strong>
          </a>

          <button
            className="lp-menu-toggle"
            type="button"
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
            aria-controls="lp-mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <div
            className={`lp-menu ${isMenuOpen ? "is-open" : ""}`}
            id="lp-mobile-menu"
            aria-label="Navegación principal"
          >
            <nav className="lp-nav">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={closeMenu}>
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="lp-actions">
              <a href="#historia" onClick={closeMenu}>
                Historia
              </a>
              <a href="#contacto" onClick={closeMenu}>
                Contacto
              </a>
              <a href="#colecciones" className="lp-action-pill" onClick={closeMenu}>
                Comprar
              </a>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="lp-hero" id="inicio">
          <div className="lp-container lp-hero-grid">
            <Reveal className="lp-hero-copy">
              <span className="lp-eyebrow">Rediseño integral de marca + tienda</span>
              <h1>Una experiencia premium para descubrir y comprar joyería.</h1>
              <p>
                Una propuesta que unifica el sitio institucional y la tienda online de La Perla en
                un recorrido elegante, claro y enfocado en conversión.
              </p>
              <div className="lp-hero-actions">
                <a href="#categorias" className="lp-btn lp-btn-primary">
                  Ver propuesta
                </a>
                <a href="#historia" className="lp-btn lp-btn-secondary">
                  Conocer estructura
                </a>
              </div>
            </Reveal>

            <Reveal className="lp-hero-visual">
              <img
                src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=1400&q=85"
                alt="Anillo de joyería fina presentado sobre fondo elegante"
              />
              <div className="lp-hero-badge">
                <span>Online + sucursal</span>
                <strong>Una sola plataforma</strong>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="lp-section" id="categorias">
          <div className="lp-container">
            <Reveal className="lp-section-head">
              <h2>Categorías protagonistas</h2>
              <p>
                La navegación guía al usuario desde la inspiración hasta la compra con accesos
                visuales, limpios y fáciles de recorrer en cualquier pantalla.
              </p>
            </Reveal>

            <div className="lp-category-grid">
              {categories.map((category) => (
                <Reveal as="article" key={category.title} className="lp-category-card">
                  <img src={category.image} alt={category.alt} />
                  <div className="lp-category-content">
                    <h3>{category.title}</h3>
                    <p>{category.subtitle}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section" id="colecciones">
          <div className="lp-container">
            <Reveal className="lp-section-head">
              <h2>Productos destacados</h2>
              <p>
                Un escaparate aspiracional para piezas estrella, novedades y colecciones con una
                presentación pensada para vender mejor.
              </p>
            </Reveal>

            <div className="lp-products-grid">
              {featuredProducts.map((product) => (
                <Reveal as="article" className="lp-product-card" key={product.name}>
                  <div className="lp-product-image">
                    <img src={product.image} alt={product.alt} />
                  </div>
                  <h3>{product.name}</h3>
                  <span className="lp-price">{product.price}</span>
                  <a href="#contacto" aria-label={`Ver detalles de ${product.name}`}>
                    Ver producto
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section" id="historia">
          <div className="lp-container lp-story">
            <Reveal className="lp-story-media">
              <img
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=85"
                alt="Exhibición premium de joyería en vitrina"
              />
            </Reveal>
            <Reveal className="lp-story-copy">
              <span className="lp-eyebrow">Marca consolidada</span>
              <h2>La Perla, ahora en una plataforma unificada.</h2>
              <p>
                La propuesta combina la parte institucional con la experiencia de tienda online para
                que el usuario conozca la marca, descubra categorías, revise producto y compre en un
                mismo recorrido.
              </p>
              <p>
                El resultado es una imagen más actual, una navegación clara y una experiencia
                coherente para desktop, tablet y móvil.
              </p>
              <div className="lp-hero-actions">
                <a href="#sucursales" className="lp-btn lp-btn-primary">
                  Ver sucursales
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="lp-section" aria-labelledby="beneficios-title">
          <div className="lp-container">
            <Reveal className="lp-section-head">
              <h2 id="beneficios-title">Beneficios de compra</h2>
              <p>
                Mensajes de confianza integrados al diseño para reforzar logística, seguridad y
                atención sin romper la estética premium.
              </p>
            </Reveal>

            <div className="lp-benefits">
              {benefits.map((benefit) => (
                <Reveal key={benefit.title} className="lp-benefit">
                  <span>{benefit.title}</span>
                  <p>{benefit.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section" id="sucursales">
          <div className="lp-container lp-locations">
            <Reveal className="lp-location-card">
              <span className="lp-eyebrow">Sucursales y asesoría</span>
              <h2>Compra online con respaldo de tienda física.</h2>
              <p>
                Una sección pensada para ubicar sucursales, consultar horarios y generar confianza
                antes de contactar o comprar.
              </p>
              <address>
                <strong>Av. Leones #2864 Local 7</strong>
                <span>Cumbres 4to Sector</span>
                <span>Monterrey, Nuevo León</span>
                <span>Tel. (81) 1500 1536</span>
                <span>ventas@laperlajoyerias.com</span>
              </address>
              <div className="lp-hero-actions">
                <a href="#contacto" className="lp-btn lp-btn-primary">
                  Solicitar propuesta
                </a>
                <a
                  href={mapsOpenUrl}
                  className="lp-btn lp-btn-outline"
                  target="_blank"
                  rel="noreferrer"
                >
                  Abrir en Google Maps
                </a>
              </div>
            </Reveal>

            <Reveal className="lp-map" aria-label="Mapa de La Perla en Cumbres, Monterrey">
              <iframe
                title="Ubicación de La Perla en Av. Leones, Cumbres 4to Sector, Monterrey"
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="lp-footer" id="contacto">
        <div className="lp-container lp-footer-grid">
          <div>
            <h2>La Perla</h2>
            <p>Propuesta de rediseño para unificar sitio institucional y tienda online.</p>
          </div>
          <div>
            <h3>Navegación</h3>
            <a href="#inicio">Inicio</a>
            <a href="#categorias">Joyería</a>
            <a href="#colecciones">Colecciones</a>
          </div>
          <div>
            <h3>Marca</h3>
            <a href="#historia">Historia</a>
            <a href="#sucursales">Sucursales</a>
            <a href="#contacto">Contacto</a>
          </div>
          <div>
            <h3>Objetivo</h3>
            <p>Consolidar imagen, simplificar navegación y convertir mejor.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
