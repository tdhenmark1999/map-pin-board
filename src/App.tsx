import { useState, useEffect } from 'react';
import { MapView } from './components/MapView';
import { PinList } from './components/PinList';
import { usePins } from './hooks/usePins';
import type { Pin } from './types';

function App() {
  const { pins, addPin, deletePin, updatePin } = usePins();
  const [selectedPinId, setSelectedPinId] = useState<string | undefined>();
  const [hoveredPinId, setHoveredPinId] = useState<string | undefined>();
  const [windowHeight, setWindowHeight] = useState(window.innerHeight);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [bottomSheetHeight, setBottomSheetHeight] = useState(50); // percentage of viewport height
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartY, setDragStartY] = useState(0);
  const [dragStartHeight, setDragStartHeight] = useState(50);

  useEffect(() => {
    const handleResize = () => {
      setWindowHeight(window.innerHeight);
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Check if mobile portrait (height > width and width <= 640px)
  const isMobilePortrait = windowWidth <= 640 && windowHeight > windowWidth;

  // Drag handlers for bottom sheet
  const handleDragStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setDragStartY(e.touches[0].clientY);
    setDragStartHeight(bottomSheetHeight);
  };

  const handleDragMove = (e: React.TouchEvent) => {
    if (!isDragging) return;

    const currentY = e.touches[0].clientY;
    const deltaY = dragStartY - currentY;
    const deltaPercentage = (deltaY / windowHeight) * 100;

    let newHeight = dragStartHeight + deltaPercentage;

    // Limit between 25% and 90%
    newHeight = Math.max(25, Math.min(90, newHeight));

    setBottomSheetHeight(newHeight);
  };

  const handleDragEnd = () => {
    setIsDragging(false);

    // Snap to nearest point: 30%, 50%, or 80%
    const snapPoints = [30, 50, 80];
    const closest = snapPoints.reduce((prev, curr) => {
      return Math.abs(curr - bottomSheetHeight) < Math.abs(prev - bottomSheetHeight) ? curr : prev;
    });

    setBottomSheetHeight(closest);
  };

  useEffect(() => {
    if (isDragging) {
      const handleTouchMove = (e: TouchEvent) => {
        e.preventDefault();
      };

      document.addEventListener('touchmove', handleTouchMove, { passive: false });

      return () => {
        document.removeEventListener('touchmove', handleTouchMove);
      };
    }
  }, [isDragging]);

  const handlePinClick = (pin: Pin) => {
    setSelectedPinId(pin.id);
  };

  const handlePinHover = (pinId: string | undefined) => {
    setHoveredPinId(pinId);
    // Clear selected pin when hovering any pin
    if (pinId) {
      setSelectedPinId(undefined);
    }
  };

  // Dynamic styles that can't be done with Tailwind
  const dynamicSidebarStyles: React.CSSProperties = isMobilePortrait ? {
    height: `${bottomSheetHeight}vh`,
    maxHeight: `${bottomSheetHeight}vh`,
    transition: isDragging ? 'none' : 'height 0.3s ease-out, max-height 0.3s ease-out',
  } : {
    maxHeight: `${windowHeight - 40}px`,
    height: `${windowHeight - 40}px`,
  };

  return (
    <>
      <div className="relative h-screen w-screen overflow-hidden">
        {/* Header - only show on mobile portrait */}
        {isMobilePortrait && (
          <header className="absolute top-0 left-0 right-0 h-14 bg-white shadow-md flex items-center justify-center z-[999] px-4">
            <div className="flex items-center gap-2">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z"
                  fill="#1f2937"
                />
              </svg>
              <h1 className="text-lg font-semibold m-0 text-gray-800">
                Map Pinboard
              </h1>
            </div>
          </header>
        )}

        {/* Map */}
        <main className="w-full h-full relative">
        <MapView
          pins={pins}
          onAddPin={addPin}
          onUpdatePin={updatePin}
          onPinClick={handlePinClick}
          onPinHover={handlePinHover}
          selectedPinId={selectedPinId}
          hoveredPinId={hoveredPinId}
        />

        {/* Info overlay - hide on mobile portrait */}
        {!isMobilePortrait && (
          <div className="absolute bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg text-sm text-gray-600">
            <p className="font-medium m-0">Click on the map to drop a pin</p>
            <p className="text-xs mt-1 m-0">Drag pins to move them</p>
          </div>
        )}
      </main>

      {/* Floating Sidebar - Pin List */}
      <aside
        className={`absolute bg-white shadow-2xl z-[1000] overflow-hidden ${
          isMobilePortrait
            ? 'bottom-0 left-0 right-0 w-full rounded-t-2xl'
            : 'top-5 left-5 w-[360px] rounded-xl'
        }`}
        style={dynamicSidebarStyles}
      >
        <PinList
          pins={pins}
          onDeletePin={deletePin}
          onPinClick={handlePinClick}
          onPinHover={handlePinHover}
          selectedPinId={selectedPinId}
          showDragHandle={isMobilePortrait}
          onDragStart={handleDragStart}
          onDragMove={handleDragMove}
          onDragEnd={handleDragEnd}
        />
      </aside>
      </div>
    </>
  );
}

export default App;
