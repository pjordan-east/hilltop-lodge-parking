export const formatDates = (arrDate, retDate) => {
  const options = { day: "numeric", month: "long", year: "numeric" };

  const formattedArrDate = new Date(arrDate).toLocaleDateString(
    "en-GB",
    options,
  );
  const formattedArrDateMini = new Date(arrDate).toLocaleDateString("en-GB");

  const formattedRetDate = new Date(retDate).toLocaleDateString(
    "en-GB",
    options,
  );
  const formattedRetDateMini = new Date(retDate).toLocaleDateString("en-GB");

  return {
    formattedArrDate,
    formattedArrDateMini,
    formattedRetDate,
    formattedRetDateMini,
  };
};
