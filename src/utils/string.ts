export function capitalizeFirstLetter(string: string): string {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export function truncateString(string: string, length: number): string {
  return string.length > length ? string.substring(0, length) + '...' : string;
}

export function slugifyString(string: string): string {
  return string
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '');
}