// src/utils/timeOptions.js

export function getHourOptions(selectedHour) {
  return Array.from({ length: 24 }, (_, h) => {
    const hour = String(h).padStart(2, "0");
    return {
      value: hour,
      label: hour,
      selected: selectedHour === hour,
    };
  });
}

export function getMinuteOptions(selectedMinute) {
  return Array.from({ length: 12 }, (_, i) => {
    const minute = String(i * 5).padStart(2, "0");
    return {
      value: minute,
      label: minute,
      selected: selectedMinute === minute,
    };
  });
}
