import React from 'react';
import { DeliverySlot } from '../types/models';

interface SlotSelectorProps {
  slots: DeliverySlot[];
  selectedSlotId: string | null;
  onSelectSlot: (slotId: string) => void;
}

export const SlotSelector: React.FC<SlotSelectorProps> = ({
  slots,
  selectedSlotId,
  onSelectSlot,
}) => {
  return (
    <div className="slot-grid">
      <h3>Choose a Delivery Slot</h3>
      <div className="slots">
        {slots.map((slot) => {
          const remaining = slot.capacity - slot.booked;
          const isFull = remaining <= 0;
          const isSelected = selectedSlotId === slot.id;

          return (
            <button
              key={slot.id}
              type="button"
              disabled={isFull}
              onClick={() => onSelectSlot(slot.id)}
              className={`slot-card ${isSelected ? 'selected' : ''} ${isFull ? 'full' : ''}`}
            >
              <strong>{slot.date}</strong>
              <span>{slot.timeRange}</span>
              <small>{isFull ? 'Full' : `${remaining} slots left`}</small>
            </button>
          );
        })}
      </div>
    </div>
  );
};