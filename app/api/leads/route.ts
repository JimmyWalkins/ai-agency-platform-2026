import { NextResponse } from "next/server";

// Webhook / import endpoint for your lead generator
export async function POST(request: Request) {
  const body = await request.json();
  
  // Example: { name, email, phone, business, source }
  console.log("New lead received:", body);

  // TODO: 
  // 1. Enrich with AI
  // 2. Save to CRM (GHL / DB)
  // 3. Trigger outreach sequence

  return NextResponse.json({ 
    success: true, 
    message: "Lead ingested. Outreach sequence started.",
    leadId: Date.now()
  });
}

export async function GET() {
  return NextResponse.json({
    leads: [
      { id: 1, name: "Example Business", status: "new" }
    ]
  });
}
