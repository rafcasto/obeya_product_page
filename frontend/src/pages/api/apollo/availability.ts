import { NextApiRequest, NextApiResponse } from 'next';

const APOLLO_CONFIG = {
  appId: '666c199595e0c717cc164111',
  schedulingLink: 'caq-vb0-1ch',
};

const APOLLO_API_KEY = process.env.APOLLO_API_KEY;
const MEETINGS_API_BASE = 'https://api.apollo.io/scheduling';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { start_date, end_date, timezone } = req.query;
    
    if (!start_date || !end_date || !timezone) {
      return res.status(400).json({ message: 'start_date, end_date, and timezone parameters are required' });
    }

    // Call Apollo API for availability
    const response = await fetch(
      `${MEETINGS_API_BASE}/${APOLLO_CONFIG.schedulingLink}/availability?` + 
      new URLSearchParams({
        start_date: start_date as string,
        end_date: end_date as string,
        timezone: timezone as string
      }),
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Apollo-App-Id': APOLLO_CONFIG.appId,
          'Authorization': `Bearer ${APOLLO_API_KEY}`
        }
      }
    );

    if (!response.ok) {
      console.error('Apollo API error:', await response.text());
      return res.status(response.status).json({ 
        message: 'Failed to fetch availability from Apollo' 
      });
    }

    const apolloData = await response.json();
    res.status(200).json({ availableSlots: apolloData.slots });
  } catch (error) {
    console.error('Error fetching availability:', error);
    res.status(500).json({ message: 'Failed to fetch availability' });
  }
}
