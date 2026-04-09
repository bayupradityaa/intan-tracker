export const groupByEvent = (events) => {

  const grouped = {};

  for (const event of events) {

    const name =
      event.title ||
      event.event_title ||
      event.name ||
      "Unknown Event";

    grouped[name] =
      (grouped[name] || 0) + 1;

  }

  return Object
    .entries(grouped)
    .map(([name, total]) => ({
      name,
      total
    }))
    .sort((a, b) => b.total - a.total);

};


export const getEventDate = (event) => {

  return (
    event._rawDate ||
    event.date ||
    event.event_date ||
    null
  );

};


export const getEventTitle = (event) => {

  return (
    event.title ||
    event.event_title ||
    event.name ||
    "Unknown Event"
  );

};


export const getEventLocation = (event) => {

  return (
    event.location ||
    event.venue ||
    event.place ||
    event.event_location ||
    "-"
  );

};
