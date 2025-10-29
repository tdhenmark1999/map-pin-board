import React from 'react';
import type { Pin } from '../types';
import { Trash2, MapPin } from 'lucide-react';

interface PinListProps {
  pins: Pin[];
  onDeletePin: (id: string) => void;
  onPinClick?: (pin: Pin) => void;
  onPinHover?: (pinId: string | undefined) => void;
  selectedPinId?: string;
  showDragHandle?: boolean;
  onDragStart?: (e: React.TouchEvent) => void;
  onDragMove?: (e: React.TouchEvent) => void;
  onDragEnd?: () => void;
}

export const PinList: React.FC<PinListProps> = ({
  pins,
  onDeletePin,
  onPinClick,
  onPinHover,
  selectedPinId,
  showDragHandle = false,
  onDragStart,
  onDragMove,
  onDragEnd
}) => {
  const formatCoordinates = (lat: number, lng: number) => {
    return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  };

  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (pins.length === 0) {
    return (
      <div className="h-full flex flex-col bg-white">
        {showDragHandle && (
          <div
            onTouchStart={onDragStart}
            onTouchMove={onDragMove}
            onTouchEnd={onDragEnd}
            className="py-4 flex justify-center items-center cursor-grab bg-white rounded-t-2xl select-none touch-none"
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            <div className="w-12 h-[5px] bg-gray-400 rounded-sm" />
          </div>
        )}
        <div className="py-5 px-6 bg-white border-b border-gray-200 flex-shrink-0">
          <h2 className="text-xl font-bold m-0 text-gray-800">Pin Lists</h2>
        </div>
        <div className="flex flex-col items-center justify-center h-full text-gray-500 p-8">
          <MapPin className="w-16 h-16 mb-4 text-gray-300" />
          <p className="text-lg font-medium">No pins yet</p>
          <p className="text-sm text-center mt-2">
            Click anywhere on the map to drop a pin
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {showDragHandle && (
        <div
          onTouchStart={onDragStart}
          onTouchMove={onDragMove}
          onTouchEnd={onDragEnd}
          className="py-4 flex justify-center items-center cursor-grab bg-white rounded-t-2xl select-none touch-none"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          <div className="w-12 h-[5px] bg-gray-400 rounded-sm" />
        </div>
      )}
      <div className="py-5 px-6 bg-white border-b border-gray-200 flex-shrink-0">
        <h2 className="text-xl font-bold m-0 text-gray-800">Pin Lists</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        {pins
          .sort((a, b) => b.timestamp - a.timestamp)
          .map((pin, index) => {
            const isSelected = pin.id === selectedPinId;

            return (
              <div
                key={pin.id}
                className={`p-4 px-6 border-b border-gray-200 cursor-pointer transition-all duration-200 ease-in-out hover:bg-gray-50 ${
                  isSelected ? 'bg-blue-50' : 'bg-transparent'
                }`}
                onClick={() => onPinClick?.(pin)}
                onMouseEnter={() => {
                  onPinHover?.(pin.id);
                }}
                onMouseLeave={() => {
                  onPinHover?.(undefined);
                }}
              >
                <div className="flex items-center gap-4">
                  {/* Pin number badge */}
                  <span className="text-lg font-semibold text-blue-600 min-w-[2rem]">
                    #{pin.pinNumber}
                  </span>

                  {/* Pin info */}
                  <div className="flex-1 min-w-0">
                    <div className="text-[0.9375rem] font-medium text-gray-800 mb-1">
                      Pin #{pin.pinNumber}
                    </div>
                    <div className="text-[0.8125rem] text-gray-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="font-mono">{formatCoordinates(pin.lat, pin.lng)}</span>
                    </div>
                  </div>

                  {/* Delete button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeletePin(pin.id);
                    }}
                    className="w-8 h-8 p-0 text-red-500 bg-transparent border border-gray-300 rounded-full cursor-pointer transition-all duration-200 flex items-center justify-center flex-shrink-0 hover:bg-red-50 hover:border-red-500"
                    aria-label="Delete pin"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
      </div>

      <style>{`
        /* Custom scrollbar */
        .overflow-y-auto::-webkit-scrollbar {
          width: 6px;
        }

        .overflow-y-auto::-webkit-scrollbar-track {
          background: transparent;
        }

        .overflow-y-auto::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 3px;
        }

        .overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: #9ca3af;
        }
      `}</style>
    </div>
  );
};
