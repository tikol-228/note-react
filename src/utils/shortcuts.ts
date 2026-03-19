export const shortAdd = (e: KeyboardEvent) => {
  const key = e.key.toLowerCase();
  return (key === 'a' || key === 'ф') && (e.metaKey || e.ctrlKey);
}

export const shortDelete = (e: KeyboardEvent) => {
  const key = e.key.toLowerCase();
  return (key === 'd' || key === 'в') && (e.metaKey || e.ctrlKey);
}