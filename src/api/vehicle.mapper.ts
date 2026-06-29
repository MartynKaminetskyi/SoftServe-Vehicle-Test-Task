import type { VehicleResponseDto, Vehicle } from '../types/vehicle';
import { toNullableNumber, toNullableText } from '../utils/normalizeVehicle';

export const mapVehicleDtoToEntity = (dto: VehicleResponseDto): Vehicle => {
  return {
    id: dto.id,
    make: toNullableText(dto.make),
    model: toNullableText(dto.model),
    year: toNullableNumber(dto.year),
    price: toNullableNumber(dto.price),
  };
};
