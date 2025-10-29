export interface Pin {
  id: string;
  lat: number;
  lng: number;
  address: string;
  timestamp: number;
  pinNumber: number;
}

export interface NominatimResponse {
  display_name: string;
  address: {
    road?: string;
    city?: string;
    state?: string;
    country?: string;
    postcode?: string;
  };
}
