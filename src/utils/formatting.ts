export function formatEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function formatPhoneNumber(phoneNumber: string): string {
  return phoneNumber.replace(/\D/g, '');
}

export function formatName(name: string): string {
  return name.trim().replace(/\s+/g, ' ');
}