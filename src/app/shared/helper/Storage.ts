export function GetStorage<T>(key: string): T | null {
  const storage = localStorage.getItem(key);
  return storage != null ? (JSON.parse(storage) as T) : null;
}

export function SetStorage(key: string, value: object) {
  const storage = localStorage.setItem(key, JSON.stringify(value));
}

export function ClearStorage() {
  localStorage.clear();
}

export function RemoveStorage(key: string) {
  localStorage.removeItem(key);
}
