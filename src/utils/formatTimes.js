export const formatTimes = (arrTime, retTime) => {
  const formattedArrTime = arrTime?.slice(0, 5);
  const formattedRetTime = retTime?.slice(0, 5);

  return {
    formattedArrTime,
    formattedRetTime,
  };
};
