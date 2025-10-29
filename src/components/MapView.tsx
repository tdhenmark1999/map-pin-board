import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import { DivIcon } from 'leaflet';
import { MapPin } from 'lucide-react';
import type { Pin } from '../types';
import { reverseGeocode } from '../utils/geocoding';
import { useState, useEffect } from 'react';
import 'leaflet/dist/leaflet.css';

interface MapViewProps {
  pins: Pin[];
  onAddPin: (pin: Pin) => void;
  onUpdatePin: (id: string, updates: Partial<Pin>) => void;
  onPinClick?: (pin: Pin) => void;
  onPinHover?: (pinId: string | undefined) => void;
  selectedPinId?: string;
  hoveredPinId?: string;
}

// Create custom icon using the actual MapPin.svg from the assessment
const createPinIcon = (isSelected: boolean = false, isHovered: boolean = false) => {
  const fillColor = isSelected ? '#3b82f6' : isHovered ? '#4b5563' : '#202020';
  const filter = isSelected
    ? 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.6))'
    : isHovered
      ? 'drop-shadow(0 0 6px rgba(0, 0, 0, 0.3))'
      : 'none';

  return new DivIcon({
    html: `
      <div class="pin-marker ${isSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''}" style="filter: ${filter};">
        <svg width="30" height="44" viewBox="0 0 30 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g filter="url(#filter0_dd_11_1897)">
            <path d="M3 14C3 7.37258 8.37258 2 15 2C21.6274 2 27 7.37258 27 14C27 20.6274 21.6274 26 15 26C8.37258 26 3 20.6274 3 14Z" fill="${fillColor}"/>
            <g clip-path="url(#clip0_11_1897)">
              <path d="M18.9775 17.3525L15 21.3299L11.0225 17.3525C8.82582 15.1558 8.82582 11.5942 11.0225 9.39753C13.2192 7.20082 16.7808 7.20082 18.9775 9.39753C21.1742 11.5942 21.1742 15.1558 18.9775 17.3525ZM15 15.875C16.3807 15.875 17.5 14.7557 17.5 13.375C17.5 11.9943 16.3807 10.875 15 10.875C13.6193 10.875 12.5 11.9943 12.5 13.375C12.5 14.7557 13.6193 15.875 15 15.875ZM15 14.625C14.3096 14.625 13.75 14.0654 13.75 13.375C13.75 12.6846 14.3096 12.125 15 12.125C15.6904 12.125 16.25 12.6846 16.25 13.375C16.25 14.0654 15.6904 14.625 15 14.625Z" fill="white"/>
            </g>
            <path d="M13.5 38C13.5 38.8284 14.1716 39.5 15 39.5C15.8284 39.5 16.5 38.8284 16.5 38H13.5ZM15 26H13.5V38H15H16.5V26H15Z" fill="${fillColor}"/>
          </g>
          <defs>
            <filter id="filter0_dd_11_1897" x="0" y="0" width="30" height="43.5" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
              <feFlood flood-opacity="0" result="BackgroundImageFix"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feOffset dy="1"/>
              <feGaussianBlur stdDeviation="1.5"/>
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
              <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_11_1897"/>
              <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
              <feOffset dy="1"/>
              <feGaussianBlur stdDeviation="1"/>
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"/>
              <feBlend mode="normal" in2="effect1_dropShadow_11_1897" result="effect2_dropShadow_11_1897"/>
              <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_11_1897" result="shape"/>
            </filter>
            <clipPath id="clip0_11_1897">
              <rect width="15" height="15" fill="white" transform="translate(7.5 6.5)"/>
            </clipPath>
          </defs>
        </svg>
      </div>
    `,
    className: 'custom-pin-icon',
    iconSize: [30, 44],
    iconAnchor: [15, 44],
    popupAnchor: [0, -44],
  });
};

function MapClickHandler({
  onAddPin,
  onUpdatePin
}: {
  onAddPin: (pin: Pin) => void;
  onUpdatePin: (id: string, updates: Partial<Pin>) => void;
}) {
  useMapEvents({
    click: async (e) => {
      const { lat, lng } = e.latlng;

      // Create pin with temporary address
      const newPin: Pin = {
        id: `pin-${Date.now()}-${Math.random()}`,
        lat,
        lng,
        address: 'Loading address...',
        timestamp: Date.now(),
        pinNumber: 0, // Will be set by usePins hook
      };

      // Add pin immediately
      onAddPin(newPin);

      // Fetch address in background
      try {
        const address = await reverseGeocode(lat, lng);
        // Update the pin with the real address
        onUpdatePin(newPin.id, { address });
      } catch (error) {
        console.error('Failed to fetch address:', error);
        onUpdatePin(newPin.id, { address: `${lat.toFixed(6)}, ${lng.toFixed(6)}` });
      }
    },
  });

  return null;
}

function MapCenterController({
  pins,
  selectedPinId
}: {
  pins: Pin[];
  selectedPinId?: string;
}) {
  const map = useMap();

  useEffect(() => {
    if (selectedPinId) {
      const selectedPin = pins.find(pin => pin.id === selectedPinId);
      if (selectedPin) {
        map.flyTo([selectedPin.lat, selectedPin.lng], 16, {
          duration: 1.5,
          easeLinearity: 0.25
        });
      }
    }
  }, [selectedPinId, pins, map]);

  return null;
}

function CustomTooltip({
  pin,
  formatCoordinates
}: {
  pin: Pin;
  formatCoordinates: (lat: number, lng: number) => string;
}) {
  const map = useMap();
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updatePosition = () => {
      const point = map.latLngToContainerPoint([pin.lat, pin.lng]);
      setPosition({ x: point.x, y: point.y });
    };

    updatePosition();
    map.on('zoom', updatePosition);
    map.on('move', updatePosition);

    return () => {
      map.off('zoom', updatePosition);
      map.off('move', updatePosition);
    };
  }, [map, pin.lat, pin.lng]);

  return (
    <div
      className="absolute bg-white rounded-lg shadow-lg p-3 px-4 min-w-[200px] max-w-[250px] z-[1000] pointer-events-none font-sans animate-[tooltipFadeIn_0.2s_ease-out_forwards]"
      style={{
        top: `${position.y - 44}px`,
        left: `${position.x + 20}px`,
      }}
    >
      <div className="text-sm font-semibold text-gray-800 mb-2">
        Pin #{pin.pinNumber}
      </div>
      <div className="text-[13px] font-mono text-gray-500 flex items-center gap-1.5">
        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
        <span>{formatCoordinates(pin.lat, pin.lng)}</span>
      </div>
    </div>
  );
}

export const MapView: React.FC<MapViewProps> = ({
  pins,
  onAddPin,
  onUpdatePin,
  onPinClick,
  onPinHover,
  selectedPinId,
  hoveredPinId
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

  return (
    <>
      <style>{`
        .leaflet-container {
          height: 100%;
          width: 100%;
          z-index: 1;
        }

        .pin-marker {
          cursor: pointer;
        }

        .pin-marker.selected {
          animation: bounce 0.5s ease-in-out;
        }

        .pin-marker.new-pin {
          animation: pinAppear 0.4s ease-out;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes pinAppear {
          0% {
            opacity: 0;
            transform: translateY(-20px) scale(0.5);
          }
          60% {
            transform: translateY(5px) scale(1.1);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .custom-pin-icon {
          background: transparent !important;
          border: none !important;
        }

        @keyframes tooltipFadeIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>

      <MapContainer
        center={[14.5995, 120.9842]}
        zoom={13}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onAddPin={onAddPin} onUpdatePin={onUpdatePin} />
        <MapCenterController pins={pins} selectedPinId={selectedPinId} />

        {pins.map((pin, index) => (
          <Marker
            key={pin.id}
            position={[pin.lat, pin.lng]}
            icon={createPinIcon(pin.id === selectedPinId, pin.id === hoveredPinId)}
            draggable={true}
            eventHandlers={{
              click: () => onPinClick?.(pin),
              mouseover: () => onPinHover?.(pin.id),
              mouseout: () => onPinHover?.(undefined),
              dragend: async (e) => {
                const marker = e.target;
                const position = marker.getLatLng();
                const address = await reverseGeocode(position.lat, position.lng);
                onUpdatePin(pin.id, {
                  lat: position.lat,
                  lng: position.lng,
                  address,
                });
              },
            }}
          />
        ))}

        {hoveredPinId && pins.map((pin) => (
          pin.id === hoveredPinId ? (
            <CustomTooltip
              key={`tooltip-${pin.id}`}
              pin={pin}
              formatCoordinates={formatCoordinates}
            />
          ) : null
        ))}
      </MapContainer>
    </>
  );
};
