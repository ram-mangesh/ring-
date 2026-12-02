export type AttendanceStatus = 'Joyfully Attending' | 'Regretfully Declining';

export interface RSVPFormData {
  name: string;
  whatsapp: string;
  attendance: AttendanceStatus;
  notes?: string;
}

export interface RSVPResponse {
  success: boolean;
  message: string;
}

/**
 * Clean RSVP submission abstraction that can easily be connected to an API route,
 * Google Sheets App Script, Supabase, Firebase, or WhatsApp webhook.
 */
export async function submitRSVP(data: RSVPFormData): Promise<RSVPResponse> {
  // 1. Basic validation
  if (!data.name || data.name.trim().length < 2) {
    throw new Error("Please enter your full name.");
  }

  const cleanPhone = data.whatsapp.replace(/[^0-9+]/g, '');
  if (cleanPhone.length < 8) {
    throw new Error("Please enter a valid WhatsApp phone number.");
  }

  if (!data.attendance) {
    throw new Error("Please select your attendance status.");
  }

  // 2. Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 800));

  // 3. Store locally in browser storage as a fallback persistence layer
  try {
    const existingRaw = localStorage.getItem('wedding_rsvps');
    const existing = existingRaw ? JSON.parse(existingRaw) : [];
    existing.push({
      ...data,
      submittedAt: new Date().toISOString()
    });
    localStorage.setItem('wedding_rsvps', JSON.stringify(existing));
  } catch (e) {
    // LocalStorage error or restricted mode
    console.warn("Could not save RSVP to localStorage:", e);
  }

  return {
    success: true,
    message: data.attendance === 'Joyfully Attending'
      ? `Thank you, ${data.name.trim()}! We look forward to celebrating together!`
      : `Thank you for letting us know, ${data.name.trim()}. You will be missed in person, but in our hearts!`
  };
}
