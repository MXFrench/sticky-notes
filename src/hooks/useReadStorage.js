export function useReadLocalStorage(key) {
  return useReadLocalStorage(key, window.localStorage);
}

export function useReadSessionStorage(key) {
  return useReadStorage(key, window.sessionStorage);
}

function useReadStorage(key, storageObject) {
  const jsonValue = storageObject.getItem(key);
  if (jsonValue === null) return null;
  return JSON.parse(jsonValue);
}