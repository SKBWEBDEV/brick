export const formatCurrency = (value) => {
  const num = Number(value) || 0;
  return `৳ ${num.toLocaleString('en-IN')}`;
};

export const formatNumber = (value) => {
  const num = Number(value) || 0;
  return num.toLocaleString('en-IN');
};

export const formatDate = (value) => {
  if (!value) return '-';
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const todayISO = () => new Date().toISOString().slice(0, 10);
