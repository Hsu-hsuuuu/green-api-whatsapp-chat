import type { ClipboardEvent } from 'react';

import { initialValues } from './initialValues';

export const normalizePhone = (value: string) => value.replace(/[ ()-]/g, '').replace(/^\+/, '');

const formatPastedPhone = (value: string) => {
  const digits = normalizePhone(value.trim());

  if (/^\d{10}$/.test(digits)) return '+7' + digits;
  if (/^[78]\d{10}$/.test(digits)) return '+7' + digits.slice(1);

  return value.trim();
};

export const handlePhonePaste = (
  event: ClipboardEvent<HTMLInputElement>,
  setPhone: (phone: string) => void,
) => {
  const value = event.clipboardData.getData('text').trim();
  const { value: current, selectionStart, selectionEnd } = event.currentTarget;

  if (!value) return;

  const replacesNumber = selectionStart === 0 && selectionEnd === current.length;

  if (!replacesNumber && current && current !== initialValues.phone) return;

  event.preventDefault();
  setPhone(value.startsWith('+') ? value : formatPastedPhone(value));
};
