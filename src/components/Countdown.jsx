import React, { useEffect, useRef, useState } from "react";

function getRemaining(target) {
  const distance = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor(distance / 3600000) % 24,
    minutes: Math.floor(distance / 60000) % 60,
    seconds: Math.floor(distance / 1000) % 60,
  };
}
export default function Countdown({ target }) {
  const [time, setTime] = useState(() => getRemaining(target));
  useEffect(() => {
    const timer = setInterval(() => setTime(getRemaining(target)), 1000);
    return () => clearInterval(timer);
  }, [target]);
  return (
    <div className="countdown" aria-label="Countdown to New Year">
      {Object.entries(time).map(([label, value]) => (
        <div className="time-unit" key={label}>
          <strong>{String(value).padStart(2, "0")}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
