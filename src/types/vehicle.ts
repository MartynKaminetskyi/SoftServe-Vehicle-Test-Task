export interface Vehicle {
  id: number;
  make: string | null;
  model: string | null;
  year: number | null;
  price: number | null;
}

export interface VehicleResponseDto {
  id: number;
  make?: string | null;
  model?: string | null;
  year?: number | null;
  price?: number | null;
}
