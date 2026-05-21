import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

  if (!stripeSecretKey || stripeSecretKey.startsWith("pk_") || stripeSecretKey === "sk_test_PLACEHOLDER") {
    // Stripe not configured yet — redirect to WhatsApp
    return NextResponse.json({
      url: "https://wa.me/1234567890?text=Hola!%20Me%20interesa%20una%20joya%20de%20Grecia%20Joyería",
    });
  }

  try {
    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe(stripeSecretKey);

    const { productId } = await req.json();

    const products = [
      { id: "anillo-elegance", name: "Anillo Elegance", description: "Anillo elegante en acabado dorado", price: 45.00 },
      { id: "collar-luna", name: "Collar Luna", description: "Collar delicado con colgante en forma de luna", price: 38.00 },
      { id: "pulsera-aurora", name: "Pulsera Aurora", description: "Pulsera fina con destellos dorados", price: 28.00 },
      { id: "aretes-brisa", name: "Aretes Brisa", description: "Aretes livianos y brillantes", price: 22.00 },
    ];

    const product = products.find((p) => p.id === productId);
    if (!product) {
      return NextResponse.json({ error: "Producto no encontrado" }, { status: 404 });
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://grecia-joyeria-one.vercel.app";

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.name,
              description: product.description,
            },
            unit_amount: Math.round(product.price * 100),
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${siteUrl}/gracias`,
      cancel_url: `${siteUrl}/?cancelado=true`,
      metadata: { productId: product.id },
    });

    return NextResponse.json({ url: session.url });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Error interno";
    console.error("Stripe checkout error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}