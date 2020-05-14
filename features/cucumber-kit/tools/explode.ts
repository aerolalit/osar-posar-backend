export function explode(separator: string, value: string, limit?: number): string[] {
  const array: string[] = value.split(separator);
  if (limit && array.length >= limit)
  {
    array.push(array.splice(limit - 1).join(separator));
  }

  return array;
}
