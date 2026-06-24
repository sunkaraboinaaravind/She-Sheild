import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { latitude, longitude } = await request.json();

    if (!latitude || !longitude) {
      return NextResponse.json(
        { error: "Latitude and longitude are required" },
        { status: 400 }
      );
    }

    // In a real application, you would:
    // 1. Fetch the user's emergency contacts from the database.
    // 2. Use a service like Twilio to send SMS messages.
    // 3. Send emails using a service like SendGrid or Resend.
    // 4. Optionally log the event for auditing/legal purposes.

    // Simulate network delay and processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log(`[ALERT TRIGGERED] Location: Lat ${latitude}, Lng ${longitude}`);
    console.log(`[ALERT SENT] SMS sent to emergency contacts.`);

    return NextResponse.json(
      { message: "Alert sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to process alert:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
