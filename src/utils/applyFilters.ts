export interface FilterParams {
  [key: string]: string | undefined;
}

export function applyFilters<T>(items: T[], filters: FilterParams): T[] {
  if (!filters || Object.values(filters).length === 0) {
    return items;
  }

  return items.filter((item) => {
    return Object.entries(filters).every(([field, value]) => {
      if (!value) return true;

      const itemValue = item[field as keyof T];
      if (itemValue === undefined || itemValue === null) return false;

      return String(itemValue).toLowerCase() === value.toLowerCase();
    });
  });
}
