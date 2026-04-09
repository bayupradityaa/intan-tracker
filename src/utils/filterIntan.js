export const INTAN_ID = 182;


// ========================================
// CHECK INTAN
// ========================================

export const hasIntan = (item) => {

  if (!item) return false;

  const members =
    item.jkt48_member ||
    item.members ||
    item.setlist?.members ||
    [];

  if (!Array.isArray(members))
    return false;

  return members.some(member => {

    if (member.member_id === INTAN_ID)
      return true;

    if (
      member.name &&
      member.name
        .toLowerCase()
        .includes("intan")
    )
      return true;

    return false;

  });

};


// ========================================
// FILTER SHOW
// ========================================

export const filterIntanShows = (shows) => {

  if (!Array.isArray(shows))
    return [];

  return shows.filter(show =>
    hasIntan(show)
  );

};


// ========================================
// FILTER EVENT
// ========================================

export const filterIntanEvents = (events) => {

  if (!Array.isArray(events))
    return [];

  return events.filter(event =>
    hasIntan(event)
  );

};


// ========================================
// FIRST SHOW DATE
// ========================================

export const getFirstShowDate = (shows) => {

  if (!shows?.length)
    return null;

  const sorted =
    [...shows].sort((a, b) => {

      const dateA =
        new Date(
          a._rawDate ||
          a.date ||
          a.show_date
        );

      const dateB =
        new Date(
          b._rawDate ||
          b.date ||
          b.show_date
        );

      return dateA - dateB;

    });

  const firstDate =
    sorted[0]._rawDate ||
    sorted[0].date ||
    sorted[0].show_date;

  if (!firstDate)
    return null;

  return new Date(firstDate)
    .toLocaleDateString(
      "id-ID",
      {
        day: "numeric",
        month: "long",
        year: "numeric"
      }
    );

};