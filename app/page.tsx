"use client";
import Image from "next/image";
import { useState } from "react";

const PRODUCTS = [
  {
    id: "anillo-elegance",
    name: "Anillo Elegance",
    desc: "Anillo elegante en acabado dorado, perfecto para cualquier ocasión.",
    price: 45.0,
    image: "/images/anillo-producto.jpg",
  },
  {
    id: "collar-luna",
    name: "Collar Luna",
    desc: "Collar delicado con colgante en forma de luna, brillo sutil y elegante.",
    price: 38.0,
    image: "/images/collar-producto.jpg",
  },
  {
    id: "pulsera-aurora",
    name: "Pulsera Aurora",
    desc: "Pulsera fina con destellos dorados, ideal para el día a día.",
    price: 28.0,
    image: "/images/pulsera-producto.jpg",
  },
  {
    id: "aretes-brisa",
    name: "Aretes Brisa",
    desc: "Aretes livianos y brillantes, que complementan cualquier look.",
    price: 22.0,
    image: "/images/aretes-producto.jpg",
  },
];

export default function Home() {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function handleBuy(productId: string) {
    setLoadingId(productId);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Error al procesar. Contactanos por WhatsApp.");
        setLoadingId(null);
      }
    } catch {
      alert("Error de conexión. Intentá de nuevo.");
      setLoadingId(null);
    }
  }

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <a href="#inicio" className="nav-logo">GRECIA</a>
        <button className="nav-toggle" aria-label="Abrir menú" onClick={() => {
          document.querySelector('.nav-links')?.classList.toggle('open');
        }}>☰</button>
        <ul className="nav-links">
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#categorias">Categorías</a></li>
          <li><a href="#productos">Tienda</a></li>
          <li><a href="#nosotros">Nosotros</a></li>
          <li><a href="#contacto" className="btn" style={{ padding: '0.5rem 1.5rem' }}>Contacto</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section id="inicio" className="hero">
        <div className="hero-bg">
          <Image src="/images/hero.jpg" alt="Joyería elegante" fill style={{ objectFit: 'cover' }} priority />
        </div>
        <div className="hero-content">
          <h1>Grecia Joyería</h1>
          <p>Donde cada pieza cuenta tu historia. Joyas artesanales que brillan con vos.</p>
          <a href="#productos" className="btn btn-filled">Comprar Ahora</a>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section id="categorias" className="section">
        <div className="section-header">
          <h2 className="section-title">Nuestras Categorías</h2>
          <p className="section-subtitle">Encontrá la joya perfecta para cada momento</p>
          <div className="divider"></div>
        </div>
        <div className="categories">
          <a href="#productos" className="category-card">
            <Image src="/images/anillo.jpg" alt="Anillos" fill style={{ objectFit: 'cover' }} sizes="(max-width:768px) 50vw, 25vw" />
            <div className="category-overlay">
              <h3>Anillos</h3>
              <p>Compromiso y elegancia</p>
            </div>
          </a>
          <a href="#productos" className="category-card">
            <Image src="/images/collar.jpg" alt="Collares" fill style={{ objectFit: 'cover' }} sizes="(max-width:768px) 50vw, 25vw" />
            <div className="category-overlay">
              <h3>Collares</h3>
              <p>Que resalten tu estilo</p>
            </div>
          </a>
          <a href="#productos" className="category-card">
            <Image src="/images/pulsera.jpg" alt="Pulseras" fill style={{ objectFit: 'cover' }} sizes="(max-width:768px) 50vw, 25vw" />
            <div className="category-overlay">
              <h3>Pulseras</h3>
              <p>Elegancia en tu muñeca</p>
            </div>
          </a>
          <a href="#productos" className="category-card">
            <Image src="/images/aretes.jpg" alt="Aretes" fill style={{ objectFit: 'cover' }} sizes="(max-width:768px) 50vw, 25vw" />
            <div className="category-overlay">
              <h3>Aretes</h3>
              <p>Brillo para tu rostro</p>
            </div>
          </a>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section id="productos" className="section">
        <div className="section-header">
          <h2 className="section-title">Nuestra Colección</h2>
          <p className="section-subtitle">Piezas seleccionadas con amor y detalle</p>
          <div className="divider"></div>
        </div>
        <div className="product-grid">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="product-card">
              <div className="product-image">
                <Image src={p.image} alt={p.name} fill style={{ objectFit: 'cover' }} sizes="(max-width:768px) 50vw, 25vw" />
              </div>
              <div className="product-info">
                <div>
                  <div className="product-name">{p.name}</div>
                  <div className="product-desc">{p.desc}</div>
                </div>
                <div className="product-price-row">
                  <div className="product-price">${p.price.toFixed(2)}</div>
                  <button
                    className="btn-buy"
                    disabled={loadingId === p.id}
                    onClick={() => handleBuy(p.id)}
                  >
                    {loadingId === p.id ? <span className="spinner"></span> : 'Comprar'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="section">
        <div className="about-grid">
          <div className="about-image">
            <Image src="/images/nosotros.jpg" alt="Nuestra historia" fill style={{ objectFit: 'cover' }} sizes="50vw" />
          </div>
          <div className="about-text">
            <h3>Nuestra Historia</h3>
            <p>
              En Grecia Joyería, cada pieza es una obra de arte. Nos dedicamos a crear y seleccionar joyas
              que reflejan la belleza y la personalidad de quien las lleva.
            </p>
            <p>
              Con años de experiencia y pasión por el detalle, ofrecemos joyería de calidad a precios
              accesibles. Porque creemos que todos merecen brillar.
            </p>
            <a href="#contacto" className="btn" style={{ marginTop: '1.5rem' }}>Hablemos</a>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Lo Que Dicen Nuestras Clientas</h2>
          <div className="divider"></div>
        </div>
        <div className="testimonials">
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p className="quote">&ldquo;Las joyas más bonitas que he tenido. El servicio es increíble y siempre encuentras algo especial.&rdquo;</p>
            <div className="name">— María L.</div>
          </div>
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p className="quote">&ldquo;Le regalé un collar a mi mamá y le encantó. La calidad se nota en cada detalle.&rdquo;</p>
            <div className="name">— Carolina R.</div>
          </div>
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p className="quote">&ldquo;Siempre compro aquí para ocasiones especiales. Nunca me decepcionan.&rdquo;</p>
            <div className="name">— Andrea P.</div>
          </div>
        </div>
      </section>

      {/* CTA / CONTACTO */}
      <section id="contacto" className="cta-section">
        <h2>¿Te Gustó Algo?</h2>
        <p>Escríbenos por WhatsApp y te atendemos al instante. Consultas, pedidos y más.</p>
        <a
          href="https://wa.me/1234567890?text=Hola!%20Me%20interesa%20una%20joya%20de%20Grecia%20Joyería"
          className="whatsapp-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          💬 Escríbenos por WhatsApp
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-logo">GRECIA JOYERÍA</div>
        <ul className="footer-links">
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#categorias">Categorías</a></li>
          <li><a href="#productos">Tienda</a></li>
          <li><a href="#nosotros">Nosotros</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>
        <p className="footer-copy">© {new Date().getFullYear()} Grecia Joyería. Joyas que cuentan tu historia.</p>
      </footer>
    </>
  );
}