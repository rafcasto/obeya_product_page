import { BookingFormData } from '@/components/BookingForm';
import { TimeSlot } from '@/components/TimeSlotPicker';

export const APOLLO_CONFIG = {
  appId: '666c199595e0c717cc164111',
  schedulingLink: 'caq-vb0-1ch',
};

// We need to load this from environment variables in a real app
export const APOLLO_API_KEY = process.env.NEXT_PUBLIC_APOLLO_API_KEY || '';

// Apollo's Meetings Widget API endpoints
export const MEETINGS_API_BASE = 'https://api.apollo.io/scheduling';

export async function getAvailableTimeSlots(date?: string): Promise<TimeSlot[]> {
  try {
    // Calculate date range (next 14 days by default)
    const startDate = date || new Date().toISOString().split('T')[0];
    const endDate = new Date(new Date(startDate).setDate(new Date(startDate).getDate() + 14))
      .toISOString().split('T')[0];

    const response = await fetch(
      `/api/apollo/availability?` + 
      new URLSearchParams({
        start_date: startDate,
        end_date: endDate,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
      }), 
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

    console.log('Availability response:', response);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Apollo API error response:', {
        status: response.status,
        statusText: response.statusText,
        body: errorText
      });
      throw new Error(`Apollo API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('Apollo availability data:', data);

    if (!data.availableSlots || !Array.isArray(data.availableSlots)) {
      console.error('Unexpected API response format:', data);
      throw new Error('Invalid API response format');
    }

    return data.availableSlots.map((slot: { start_time: string; id?: string; slot_id?: string }) => {
      console.log('Processing slot:', slot);
      return {
        date: new Date(slot.start_time).toISOString().split('T')[0],
        time: new Date(slot.start_time).toTimeString().split(' ')[0],
        timezoneOffset: new Date().getTimezoneOffset(),
        slotId: slot.id || slot.slot_id
      };
    });
  } catch (error) {
    console.error('Error fetching available slots:', error);
    throw error;
  }
}

export async function scheduleBooking(
  formData: BookingFormData,
  timeSlot: TimeSlot
): Promise<{ success: boolean; bookingId?: string; error?: string }> {
  try {
    console.log('Scheduling booking with:', { formData, timeSlot });
    
    const requestData = {
      slot_id: timeSlot.slotId,
      attendee: {
        name: formData.fullName,
        email: formData.email,
        company: formData.companyName,
        company_size: formData.companySize,
        industry: formData.industry
      }
    };
    
    console.log('Sending request with data:', requestData);
    
    const response = await fetch('/api/apollo/book', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to schedule meeting');
    }

    const data = await response.json();
    return {
      success: true,
      bookingId: data.booking_id
    };
  } catch (error) {
    console.error('Error scheduling booking:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    };
  }
}
