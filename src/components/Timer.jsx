import React, { useEffect, useState } from "react";

export default function Timer({ seconds = 30, onTimeout }) {
  const [time, setTime] = useState(seconds);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          clearInterval(interval);
          onTimeout();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [seconds]);

  const minutes = "00";
  const secondsLeft = String(time % 60).padStart(2, "0");

  const progress = (time / seconds) * 100;

  const getColor = () => {
    if (time <= 10) return "stroke-red-500 text-red-600";
    if (time <= 20) return "stroke-yellow-500 text-yellow-600";
    return "stroke-blue-600 text-blue-600";
  };

  return (
    <div className="flex justify-end mb-8">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90 drop-shadow-lg">
          <circle
            cx="48"
            cy="48"
            r="40"
            stroke="#e5e7eb"
            strokeWidth="7"
            fill="transparent"
          />
        </svg>

        <svg className="absolute w-full h-full transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r="40"
            strokeWidth="7"
            fill="transparent"
            className={`transition-all duration-700 ease-out ${getColor()}`}
            strokeDasharray={2 * Math.PI * 40}
            strokeDashoffset={(2 * Math.PI * 40 * (100 - progress)) / 100}
            strokeLinecap="round"
          />
        </svg>

        <p className="absolute text-2xl font-bold tracking-wide">
          {minutes}:{secondsLeft}
        </p>
      </div>
    </div>
  );
}
