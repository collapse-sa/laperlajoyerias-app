import React from "react";
import "./laperla.css"

const categories = [
  {
    title: "Aretes",
    subtitle: "Piezas elegantes para todos los días",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Collares",
    subtitle: "Diseños delicados con presencia premium",
    image:
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Anillos",
    subtitle: "Colecciones modernas y atemporales",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=80",
  },
];

const featuredProducts = [
  {
    name: "Pulsera Perla Dorada",
    price: "$899 MXN",
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Aretes Aura",
    price: "$649 MXN",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Anillo Signature",
    price: "$749 MXN",
    image:
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Collar Eclipse",
    price: "$1,090 MXN",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
  },
];

const benefits = [
  "Envíos a todo México",
  "Pagos seguros",
  "Atención personalizada",
  "Compra en línea y recoge",
];

export default function LaPerlaUnifiedRedesign() {
  return (
    <>
       <div className="lp-page">
        <div className="lp-topbar">
          <div className="lp-container lp-topbar-inner">
            <span>Envío gratis en compras mayores a $990</span>
            <span>Compra en línea o recoge en sucursal</span>
            <span>Atención personalizada</span>
          </div>
        </div>

        <header className="lp-header">
          <div className="lp-container lp-header-inner">
            <nav className="lp-nav">
              <a href="#inicio">Inicio</a>
              <a href="#categorias">Joyería</a>
              <a href="#colecciones">Colecciones</a>
              <a href="#sucursales">Sucursales</a>
            </nav>

            <div className="lp-brand">
              <div className="lp-brand-mark">Propuesta de rediseño</div>
              <h1>La Perla</h1>
              <p>Joyería + tienda online en una sola experiencia</p>
            </div>

            <div className="lp-actions">
              <a href="#historia">Historia</a>
              <a href="#contacto">Contacto</a>
              <a href="#colecciones" className="lp-action-pill">Comprar</a>
            </div>
          </div>
        </header>

        <main>
          <section className="lp-hero" id="inicio">
            <div className="lp-container lp-hero-grid">
              <div className="lp-hero-copy">
                <span className="lp-eyebrow">Rediseño integral de marca + tienda</span>
                <h2>Una sola experiencia premium para descubrir y comprar.</h2>
                <p>
                  Este boceto unifica el sitio institucional y la tienda online en una plataforma
                  moderna, elegante y enfocada en conversión. Más claridad para el cliente, mejor
                  presentación de marca y una compra mucho más intuitiva.
                </p>
                <div className="lp-hero-actions">
                  <a href="#categorias" className="lp-btn lp-btn-primary">Ver propuesta</a>
                  <a href="#historia" className="lp-btn lp-btn-secondary">Conocer estructura</a>
                </div>
              </div>

              <div className="lp-hero-visual" />
            </div>
          </section>

          <section className="lp-section" id="categorias">
            <div className="lp-container">
              <div className="lp-section-head">
                <div>
                  <h3>Categorías protagonistas</h3>
                </div>
                <p>
                  En lugar de separar la marca de la tienda, la navegación guía al usuario desde la
                  inspiración hasta la compra con categorías visuales y limpias.
                </p>
              </div>

              <div className="lp-category-grid">
                {categories.map((category) => (
                  <article
                    key={category.title}
                    className="lp-category-card"
                    style={{ backgroundImage: `url(${category.image})` }}
                  >
                    <div className="lp-category-content">
                      <h4>{category.title}</h4>
                      <p>{category.subtitle}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="lp-section" id="colecciones">
            <div className="lp-container">
              <div className="lp-section-head">
                <div>
                  <h3>Productos destacados</h3>
                </div>
                <p>
                  Este bloque funciona como combinación de escaparate y tienda: productos estrella,
                  novedades y colecciones con una presentación más aspiracional.
                </p>
              </div>

              <div className="lp-products-grid">
                {featuredProducts.map((product) => (
                  <article className="lp-product-card" key={product.name}>
                    <div
                      className="lp-product-image"
                      style={{ backgroundImage: `url(${product.image})` }}
                    />
                    <h4>{product.name}</h4>
                    <span className="lp-price">{product.price}</span>
                    <a href="#contacto">Ver producto →</a>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="lp-section" id="historia">
            <div className="lp-container lp-story">
              <div className="lp-story-media" />
              <div className="lp-story-copy">
                <h3>Una marca consolidada, ahora en una plataforma unificada.</h3>
                <p>
                  La propuesta combina la parte institucional de La Perla con la experiencia de la
                  tienda online. En vez de tener dos sitios separados, el usuario conoce la marca,
                  descubre las categorías, revisa producto y compra dentro del mismo recorrido.
                </p>
                <p>
                  El resultado es una imagen más actual, una navegación más clara y una experiencia
                  mucho más coherente para desktop y móvil.
                </p>
                <div className="lp-hero-actions">
                  <a href="#sucursales" className="lp-btn lp-btn-primary">Ver sucursales</a>
                </div>
              </div>
            </div>
          </section>

          <section className="lp-section">
            <div className="lp-container">
              <div className="lp-section-head">
                <div>
                  <h3>Beneficios de compra</h3>
                </div>
                <p>
                  Aquí se integran mensajes que ayudan a convertir: confianza, logística y atención.
                </p>
              </div>

              <div className="lp-benefits">
                {benefits.map((benefit) => (
                  <div key={benefit} className="lp-benefit">{benefit}</div>
                ))}
              </div>
            </div>
          </section>

          <section className="lp-section" id="sucursales">
            <div className="lp-container lp-locations">
              <div className="lp-location-card">
                <h3>Sucursales y contacto</h3>
                <p>
                  Una sección moderna para ubicar tiendas físicas, ver horarios y generar confianza.
                </p>
                <p><strong>Monterrey, Nuevo León</strong></p>
                <p>Tel. (81) 1500 1536</p>
                <p>ventas@laperlajoyerias.com</p>
                <div className="lp-hero-actions">
                  <a href="#contacto" className="lp-btn lp-btn-primary">Solicitar propuesta</a>
                </div>
              </div>
              <div className="lp-map" />
            </div>
          </section>
        </main>

        <footer className="lp-footer" id="contacto">
          <div className="lp-container lp-footer-grid">
            <div>
              <h4>La Perla</h4>
              <p>Propuesta de rediseño para unificar sitio institucional y tienda online.</p>
            </div>
            <div>
              <h4>Navegación</h4>
              <a href="#inicio">Inicio</a><br />
              <a href="#categorias">Joyería</a><br />
              <a href="#colecciones">Colecciones</a>
            </div>
            <div>
              <h4>Marca</h4>
              <a href="#historia">Historia</a><br />
              <a href="#sucursales">Sucursales</a><br />
              <a href="#contacto">Contacto</a>
            </div>
            <div>
              <h4>Objetivo</h4>
              <p>Consolidar imagen, simplificar navegación y vender mejor.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
