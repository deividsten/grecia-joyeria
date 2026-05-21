import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gracias — Grecia Joyería",
};

export default function ThankYou() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0A0A0A',
      color: '#FAFAFA',
      textAlign: 'center',
      padding: '2rem',
      fontFamily: "'Inter', sans-serif",
    }}>
      <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>✨</div>
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        color: '#C9A84C',
        fontSize: '2.5rem',
        marginBottom: '1rem',
        letterSpacing: '2px',
      }}>
        ¡Gracias por tu compra!
      </h1>
      <p style={{
        color: '#9A9A9A',
        maxWidth: '440px',
        lineHeight: '1.8',
        marginBottom: '2rem',
      }}>
        Recibirás un email de confirmación con los detalles de tu pedido.
        Si tenés preguntas, no dudes en contactarnos.
      </p>
      <a href="/" style={{
        padding: '1rem 2.5rem',
        border: '1px solid #C9A84C',
        color: '#C9A84C',
        textDecoration: 'none',
        textTransform: 'uppercase',
        letterSpacing: '3px',
        fontSize: '0.75rem',
        fontWeight: 600,
        transition: 'all 0.3s',
      }}>
        Volver al Inicio
      </a>
    </div>
  );
}