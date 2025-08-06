export function applySorting<T>(
  items: T[],
  sort: string,
  order: 'asc' | 'desc',
): T[] {
  if (!sort) {
    return items;
  }

  return order === 'desc'
    ? items.sort((a, b) =>
        String(b[sort as keyof T]).localeCompare(String(a[sort as keyof T])),
      )
    : items.sort((a, b) =>
        String(a[sort as keyof T]).localeCompare(String(b[sort as keyof T])),
      );
}
