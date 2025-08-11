export function uniqueArray<T>(array: T[]): T[] {
  return [...new Set(array)];
}

export function chunkArray<T>(array: T[], size: number): T[][] {
  const chunked: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunked.push(array.slice(i, i + size));
  }
  return chunked;
}

export function flattenArray<T>(array: T[][]): T[] {
  return array.reduce((acc, val) => acc.concat(val), []);
}