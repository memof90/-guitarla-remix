export const formaterDate = (date: string) => {
  const event = new Date(date);
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "2-digit",
  };

  return event.toLocaleDateString("en-US", options);
};
