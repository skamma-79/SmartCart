export function readStorageItem(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    console.error(`SmartCart could not read local storage key "${key}":`, error);
    return null;
  }
}

export function writeStorageItem(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (error) {
    console.error(`SmartCart could not write local storage key "${key}":`, error);
    return false;
  }
}