import { useState } from 'react';
import Image from 'next/image';

interface TimeSlotPickerProps {
  onSubmit: (selectedSlot: TimeSlot) => void;
  onBack: () => void;
  availableSlots: TimeSlot[];
}

export interface TimeSlot {
  date: string;
  time: string;
  timezoneOffset: number;
  slotId: string;
  duration?: number;
  meetingType?: string;
  hostName?: string;
  hostAvatar?: string;
  meetingDescription?: string;
}

export default function TimeSlotPicker({ onSubmit, onBack, availableSlots }: TimeSlotPickerProps) {
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSlot) {
      onSubmit(selectedSlot);
    }
  };

  // Group slots by date
  const slotsByDate = availableSlots.reduce((acc, slot) => {
    const date = new Date(slot.date).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(slot);
    return acc;
  }, {} as Record<string, TimeSlot[]>);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {Object.entries(slotsByDate).map(([date, slots]) => (
          <div key={date} className="border rounded-lg p-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">{date}</h3>
            <div className="grid grid-cols-2 gap-2">
              {slots.map((slot, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-4 text-sm rounded-md w-full ${
                    selectedSlot === slot
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    {slot.hostAvatar && (
                      <Image
                        src={slot.hostAvatar}
                        alt={slot.hostName || 'Host avatar'}
                        width={32}
                        height={32}
                        className="rounded-full"
                      />
                    )}
                    <div className="text-left">
                      <div className="font-medium">
                        {new Date(slot.date + 'T' + slot.time).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                      {slot.hostName && (
                        <div className={`text-xs ${selectedSlot === slot ? 'text-white/90' : 'text-gray-500'}`}>
                          with {slot.hostName}
                        </div>
                      )}
                      {slot.duration && (
                        <div className={`text-xs ${selectedSlot === slot ? 'text-white/80' : 'text-gray-400'}`}>
                          {slot.duration} minutes • {slot.meetingType}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={!selectedSlot}
          className={`px-4 py-2 text-sm font-medium text-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
            selectedSlot
              ? 'bg-indigo-600 hover:bg-indigo-700'
              : 'bg-gray-400 cursor-not-allowed'
          }`}
        >
          Schedule Meeting
        </button>
      </div>
    </form>
  );
}
