import { NextRequest, NextResponse } from 'next/server';

interface BookingRequest {
  slot_id: string;
  attendee: {
    name: string;
    email: string;
    company?: string;
    company_size?: string;
    industry?: string;
  };
}

const APOLLO_CONFIG = {
  appId: '666c199595e0c717cc164111',
  schedulingLink: 'caq-vb0-1ch',
};

const APOLLO_API_KEY = process.env.APOLLO_API_KEY;
const MEETINGS_API_BASE = 'https://api.apollo.io/scheduling';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json() as BookingRequest;
    const { slot_id, attendee } = data;
    
    if (!slot_id || !attendee?.name || !attendee?.email) {
      return NextResponse.json(
        { message: 'Missing required fields: slot_id, name, and email are required' },
        { status: 400 }
      );
    }

    // Call the actual Apollo API to book the meeting
    const apolloResponse = await fetch(
      `${MEETINGS_API_BASE}/${APOLLO_CONFIG.schedulingLink}/book`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Apollo-App-Id': APOLLO_CONFIG.appId,
          'Authorization': `Bearer ${APOLLO_API_KEY}`
        },
        body: JSON.stringify({
          slot_id,
          attendee
        })
      }
    );

    if (!apolloResponse.ok) {
      const error = await apolloResponse.text();
      console.error('Apollo API booking error:', error);
      return NextResponse.json(
        { message: 'Failed to book meeting with Apollo', error },
        { status: apolloResponse.status }
      );
    }

    const bookingData = await apolloResponse.json();
    return NextResponse.json({
      success: true,
      booking_id: bookingData.booking_id,
      meetingLink: bookingData.meeting_link,
      calendarEvent: bookingData.calendar_event
    });
  } catch (error) {
    console.error('Error in booking API route:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
