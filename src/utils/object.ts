/* Object utilities */

export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

export function isEmpty(obj: object): boolean {
  return Object.keys(obj).length === 0;
}

export function mergeDeep(target: any, source: any): any {
  for (const key in source) {
    if (source[key] instanceof Object && key in target) {
      Object.assign(source[key], mergeDeep(target[key], source[key]));
    }
  }
  return { ...target, ...source };
}

export function omit(obj: object, keys: string[]): object {
  return Object.keys(obj)
    .filter(key => !keys.includes(key))
    .reduce((acc, key) => ({ ...acc, [key]: obj[key] }), {});
}
