export const groupBySetlist = (shows) => {

  const grouped = {};

  for (const show of shows) {

    const setlist =
      show.title ||
      show.setlist?.name ||
      show.set_list ||
      show.setlist_name ||
      "Unknown Setlist";

    grouped[setlist] =
      (grouped[setlist] || 0) + 1;

  }

  return Object
    .entries(grouped)
    .map(([name, total]) => ({
      name,
      total
    }))
    .sort((a, b) => b.total - a.total);

};


// ========================================
// HELPER UNTUK UI
// ========================================

export const getShowDate = (show) => {

  return (
    show._rawDate ||
    show.date ||
    show.show_date ||
    show.showdate ||
    null
  );

};


export const getSetlistName = (show) => {

  return (
    show.title ||
    show.setlist?.name ||
    show.set_list ||
    show.setlist_name ||
    "Unknown Setlist"
  );

};


export const getShowTime = (show) => {

  return (
    show.time ||
    show.show_time ||
    show.start_time ||
    null
  );

};


export const getShowMembers = (show) => {

  return (
    show.jkt48_member ||
    show.members ||
    show.setlist?.members ||
    []
  );

};


export const formatShowDate = (show) => {

  const rawDate = getShowDate(show);
  if (!rawDate)
    return "-";

  const parsedDate = new Date(rawDate);
  if (Number.isNaN(parsedDate.getTime()))
    return rawDate;

  return parsedDate.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

};


export const getUniqueShowMonths = (shows) => {

  const unique = new Map();

  shows.forEach((show) => {
    if (!show._month || !show._year)
      return;

    unique.set(`${show._year}-${show._month}`, {
      month: show._month,
      year: show._year,
      label: new Date(show._year, show._month - 1, 1).toLocaleDateString("id-ID", {
        month: "long",
        year: "numeric"
      })
    });
  });

  return Array
    .from(unique.values())
    .sort((a, b) => b.year - a.year || b.month - a.month);

};
