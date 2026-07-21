// localStorage replacement for AsyncStorage. Same key/value shape as the RN app:
// key = `${nameAndID} ${new Date().toUTCString()}`, value = JSON record.
const PREFIX = 'sgrq:';

export function saveRecord(record) {
  const key = `${PREFIX}${record.nameAndID} ${new Date().toUTCString()}`;
  localStorage.setItem(key, JSON.stringify(record));
  return key;
}

export function getAllRecords() {
  const out = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith(PREFIX)) {
      try {
        out.push([key, JSON.parse(localStorage.getItem(key))]);
      } catch {
        // skip corrupt entries
      }
    }
  }
  // Newest first.
  return out.reverse();
}

export function deleteRecord(key) {
  localStorage.removeItem(key);
}
