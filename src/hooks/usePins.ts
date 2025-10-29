import { useState, useEffect } from 'react';
import type { Pin } from '../types';

const STORAGE_KEY = 'map-pins';
const PIN_COUNTER_KEY = 'map-pins-counter';

export const usePins = () => {
  const [pins, setPins] = useState<Pin[]>(() => {
    // Load from localStorage on initial render
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading pins from localStorage:', error);
      return [];
    }
  });

  const [nextPinNumber, setNextPinNumber] = useState<number>(() => {
    // Load counter from localStorage
    try {
      const stored = localStorage.getItem(PIN_COUNTER_KEY);
      if (stored) {
        return parseInt(stored, 10);
      }
      // If no counter exists, calculate from existing pins
      const maxNumber = pins.reduce((max, pin) =>
        Math.max(max, pin.pinNumber || 0), 0
      );
      return maxNumber + 1;
    } catch (error) {
      console.error('Error loading pin counter from localStorage:', error);
      return 1;
    }
  });

  // Save to localStorage whenever pins change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pins));
    } catch (error) {
      console.error('Error saving pins to localStorage:', error);
    }
  }, [pins]);

  // Save counter to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(PIN_COUNTER_KEY, nextPinNumber.toString());
    } catch (error) {
      console.error('Error saving pin counter to localStorage:', error);
    }
  }, [nextPinNumber]);

  const addPin = (pin: Pin) => {
    const pinWithNumber = { ...pin, pinNumber: nextPinNumber };
    setPins((prev) => [...prev, pinWithNumber]);
    setNextPinNumber(prev => prev + 1);
  };

  const deletePin = (id: string) => {
    setPins((prev) => prev.filter((pin) => pin.id !== id));
  };

  const updatePin = (id: string, updates: Partial<Pin>) => {
    setPins((prev) =>
      prev.map((pin) => (pin.id === id ? { ...pin, ...updates } : pin))
    );
  };

  return {
    pins,
    addPin,
    deletePin,
    updatePin,
  };
};
