export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

export function parseDate(dateString: string): Date {
  return new Date(dateString);
}

export function handleApiError(error: any): void {
  console.error('API Error:', error);
  alert('An error occurred. Please try again later.');
}