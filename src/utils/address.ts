/* Address utilities */

import { isValid as isValidPostalCode } from 'postal-codes-js';

export function validatePostalCode(postalCode: string, country: string): boolean {
  return isValidPostalCode(country, postalCode) === true;
}

export function formatAddress(address: {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}): string {
  return `${address.addressLine1}${address.addressLine2 ? ', ' + address.addressLine2 : ''}, ${address.city}, ${address.state} ${address.postalCode}, ${address.country}`;
}
