import { NextApiRequest, NextApiResponse } from 'next';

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

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    console.log('Received booking request:', req.body);
    
    const { slot_id, attendee } = req.body as BookingRequest;
    
    if (!slot_id || !attendee?.name || !attendee?.email) {
      console.error('Validation failed:', { slot_id, attendee });
      return res.status(400).json({ 
        message: 'Missing required fields: slot_id, name, and email are required',
        received: { slot_id, attendee }
      });
    }

    const APOLLO_CONFIG = {
      appId: '666c199595e0c717cc164111',
      schedulingLink: 'caq-vb0-1ch',
    };
    
    const APOLLO_API_KEY = process.env.APOLLO_API_KEY;
    const MEETINGS_API_BASE = 'https://api.apollo.io/scheduling';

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
      return res.status(apolloResponse.status).json({ 
        message: 'Failed to book meeting with Apollo',
        error: error
      });
    }

    const bookingData = await apolloResponse.json();
    res.status(200).json({
      success: true,
      booking_id: bookingData.booking_id,
      meetingLink: bookingData.meeting_link,
      calendarEvent: bookingData.calendar_event
    });
  } catch (error) {
    console.error('Error booking meeting:', error);
    res.status(500).json({ message: 'Failed to book meeting' });
  }
}
