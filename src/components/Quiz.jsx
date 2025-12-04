import React, { useState } from "react";
import Timer from "./Timer";

export default function Quiz({ questions, onFinish }) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const q = questions[index];

  const isLocked = Boolean(answers[q.id]);

  function handleSelect(value) {
    if (isLocked) return;
    setAnswers((prev) => ({ ...prev, [q.id]: value }));
  }

  function nextQuestion(auto = false) {
    if (auto) alert("⏳ Time’s up! Moving to next question…");

    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      onFinish(answers);
    }
  }

  return (
    <div className="bg-white p-10 rounded-2xl shadow-xl border border-gray-200">

      {/* Timer */}
      <Timer key={index} seconds={30} onTimeout={() => nextQuestion(true)} />

      {/* Question */}
      <h2 className="text-2xl font-bold mb-8 text-gray-800">
        <span className="text-blue-600">Q{index + 1}:</span> {q.question}
      </h2>

      {/* Options */}
      <div className="space-y-4">
        {q.options.map((opt, i) => {
          const isSelected = answers[q.id] === opt;

          return (
            <label
              key={i}
              className={`block p-4 rounded-xl border cursor-pointer transition-all duration-300
                ${
                  isSelected
                    ? "bg-blue-100 border-blue-500 shadow-md scale-[1.01]"
                    : "bg-gray-50 border-gray-300 hover:bg-gray-100"
                }
                ${isLocked ? "opacity-60 cursor-not-allowed" : ""}
              `}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name={`q${q.id}`}
                  checked={isSelected}
                  onChange={() => handleSelect(opt)}
                  disabled={isLocked}
                  className="w-5 h-5 accent-blue-600"
                />
                <span className="text-gray-800 text-lg">{opt}</span>
              </div>
            </label>
          );
        })}
      </div>

      {/* Buttons */}
      <div className="mt-10 flex justify-between">

        <button
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
          className={`px-6 py-2 rounded-lg border text-gray-700 font-medium transition ${
            index === 0
              ? "opacity-40 cursor-not-allowed"
              : "hover:bg-gray-100 active:scale-95"
          }`}
        >
          ← Prev
        </button>

        <button
          onClick={() => nextQuestion(false)}
          className={`px-6 py-2 rounded-lg text-white font-semibold shadow-lg transition 
            ${
              isLocked
                ? "bg-blue-600 hover:bg-blue-700 active:scale-95"
                : "bg-blue-300 cursor-not-allowed"
            }
          `}
        >
          {index === questions.length - 1 ? "Submit" : "Next →"}
        </button>

      </div>
    </div>
  );
}
