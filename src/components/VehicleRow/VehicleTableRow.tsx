import { useState } from 'react';
import type { KeyboardEventHandler } from 'react';
import { EditIcon } from '../icons/EditIcon';
import type { Vehicle } from '../../types/vehicle';
import { formatField } from '../../utils/formatter';
import styles from './VehicleTableRow.module.css';

interface VehicleTableRowProps {
  vehicle: Vehicle;
  onPriceUpdate: (id: number, price: number | null) => Promise<void>;
  isSaving: boolean;
}

type ParseResult = { status: boolean; value?: number | null; error?: string };

const parsePriceInput = (value: string): ParseResult => {
  const trimmedValue = value.trim();

  if (trimmedValue.length === 0) {
    return { status: true, value: null };
  }

  const parsedPrice = Number(trimmedValue);
  const isValidPrice = Number.isFinite(parsedPrice) && parsedPrice >= 0;

  if (!isValidPrice) {
    return { status: false, error: 'Enter a valid non-negative number.' };
  }

  return { status: true, value: parsedPrice };
};

export const VehicleTableRow = ({
  vehicle,
  onPriceUpdate,
  isSaving,
}: VehicleTableRowProps) => {
  const [isEditingPrice, setIsEditingPrice] = useState(false);
  const [priceInput, setPriceInput] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);

  const handleEditStart = () => {
    setPriceInput(vehicle.price?.toString() ?? '');
    setInputError(null);
    setIsEditingPrice(true);
  };

  const handleEditCancel = () => {
    setPriceInput(vehicle.price?.toString() ?? '');
    setInputError(null);
    setIsEditingPrice(false);
  };

  const handleEditSave = async () => {
    const parseResult = parsePriceInput(priceInput);

    if (!parseResult.status) {
      setInputError(parseResult.error);
      return;
    }

    setIsEditingPrice(false);
    setInputError(null);

    try {
      await onPriceUpdate(vehicle.id, parseResult.value);
    } catch {
      setIsEditingPrice(true);
      setInputError('Failed to save. Please try again.');
    }
  };

  const handleKeyDown: KeyboardEventHandler<HTMLInputElement> = (event) => {
    if (event.key === 'Enter') {
      void handleEditSave();
    }

    if (event.key === 'Escape') {
      handleEditCancel();
    }
  };

  return (
    <tr className={styles.row}>
      <td>{formatField(vehicle.make)}</td>
      <td>{formatField(vehicle.model)}</td>
      <td>{formatField(vehicle.year)}</td>
      <td className={styles.priceCell}>
        {!isEditingPrice ? (
          <div className={styles.priceView}>
            <span className={styles.priceValue}>
              {isSaving ? 'Saving...' : formatField(vehicle.price)}
            </span>
            <button
              type="button"
              className={styles.editButton}
              onClick={handleEditStart}
              disabled={isSaving}
              aria-label={`Edit price for ${vehicle.make ?? 'vehicle'} ${vehicle.model ?? ''}`}
            >
              <EditIcon />
            </button>
          </div>
        ) : (
          <div className={styles.editor}>
            <input
              type="text"
              inputMode="decimal"
              value={priceInput}
              onChange={(event) => {
                setPriceInput(event.target.value);
                setInputError(null);
              }}
              onKeyDown={handleKeyDown}
              className={styles.priceInput}
              autoFocus
              aria-label="Vehicle price"
              disabled={isSaving}
            />
            <div className={styles.editorActions}>
              <button
                type="button"
                onClick={() => void handleEditSave()}
                className={styles.saveButton}
                disabled={isSaving}
              >
                Save
              </button>
              <button
                type="button"
                onClick={handleEditCancel}
                className={styles.cancelButton}
                disabled={isSaving}
              >
                Cancel
              </button>
            </div>
            {inputError !== null && (
              <p className={styles.validationMessage}>{inputError}</p>
            )}
          </div>
        )}
      </td>
    </tr>
  );
};
