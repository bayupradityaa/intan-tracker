export const truncateLabel = (label, maxLen = 20) => {
  if (!label) return '';
  return label.length > maxLen ? label.slice(0, maxLen) + '…' : label;
};

export const prepareSetlistChartData = (groupedSetlist) => {
  return groupedSetlist.map(item => ({
    name: truncateLabel(item.name, 22),
    fullName: item.name,
    total: item.total,
  }));
};

export const prepareEventChartData = (groupedEvents) => {
  return groupedEvents.map(item => ({
    name: truncateLabel(item.name, 22),
    fullName: item.name,
    total: item.total,
  }));
};