import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, company, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    const host = req.headers.get("host") || "localhost:3000";
    const origin = req.headers.get("origin") || `http://${host}`;

    // Submit to FormSubmit endpoint for direct email delivery to Sunnie's inbox
    const response = await fetch("https://formsubmit.co/ajax/sunniebitla@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: origin,
        Referer: `${origin}/`,
      },
      body: JSON.stringify({
        name,
        email,
        company: company || "Not specified",
        message,
        _subject: `🚀 Portfolio Inquiry from ${name}`,
        _template: "table",
        _captcha: "false",
      }),
    });

    const data = await response.json();

    if (data.success === "false" || data.success === false) {
      if (data.message && data.message.includes("Activation")) {
        return NextResponse.json({
          needsActivation: true,
          message: "Form activation email sent to sunniebitla@gmail.com. Please click 'Activate Form' in your inbox (check spam if needed) to enable incoming emails.",
        });
      }
      return NextResponse.json(
        { error: data.message || "Failed to deliver message." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again or reach out directly to sunniebitla@gmail.com." },
      { status: 500 }
    );
  }
}
