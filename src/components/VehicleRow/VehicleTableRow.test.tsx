import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Vehicle } from '../../types/vehicle';
import { VehicleTableRow } from './VehicleTableRow';

const vehicleFixture: Vehicle = {
  id: 1,
  make: 'Toyota',
  model: 'Corolla',
  year: 2020,
  price: 30000,
};

describe('VehicleTableRow', () => {
  it('disables edit action and shows saving placeholder while saving', () => {
    render(
      <table>
        <tbody>
          <VehicleTableRow
            vehicle={vehicleFixture}
            onPriceUpdate={vi.fn()}
            isSaving
          />
        </tbody>
      </table>,
    );

    expect(screen.getByText('Saving...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /edit price/i })).toBeDisabled();
  });

  it('shows validation message for invalid input before save', async () => {
    const user = userEvent.setup();

    render(
      <table>
        <tbody>
          <VehicleTableRow
            vehicle={vehicleFixture}
            onPriceUpdate={vi.fn()}
            isSaving={false}
          />
        </tbody>
      </table>,
    );

    await user.click(screen.getByRole('button', { name: /edit price/i }));

    const input = screen.getByLabelText('Vehicle price');
    await user.clear(input);
    await user.type(input, '-42');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(screen.getByText('Price cannot be negative.')).toBeInTheDocument();
  });
});
