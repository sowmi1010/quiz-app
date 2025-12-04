import React, { useEffect, useState, useRef } from "react";
import questions from "../data/questions";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Result({ answers }) {
  const [score, setScore] = useState(0);
  const total = questions.length;
  const resultRef = useRef(null);

  useEffect(() => {
    let s = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.answer) s++;
    });
    setScore(s);
  }, []);

  const percentage = Math.round((score / total) * 100);

  const getMedal = () => {
    if (percentage >= 90) return "🥇 Excellent!";
    if (percentage >= 70) return "🥈 Great Job!";
    if (percentage >= 50) return "🥉 Good Effort!";
    return "📘 Keep Practicing!";
  };

  const getBarColor = () =>
    percentage >= 80 ? "stroke-green-500" :
    percentage >= 50 ? "stroke-yellow-500" :
    "stroke-red-500";

  // PDF Download
  const downloadPDF = () => {
    const input = resultRef.current;

    html2canvas(input, { scale: 2 }).then((canvas) => {
      const img = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const width = 190;
      const height = (canvas.height * width) / canvas.width;

      pdf.addImage(img, "PNG", 10, 10, width, height);
      pdf.save("Quiz_Result.pdf");
    });
  };

  useEffect(() => {
    const t = setTimeout(() => downloadPDF(), 5000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      ref={resultRef}
      className="bg-gradient-to-b from-white to-gray-100 p-10 rounded-2xl shadow-xl border border-gray-300 max-w-3xl mx-auto animate-fadeIn"
    >
      {/* Title */}
      <h2 className="text-3xl font-extrabold mb-8 text-center text-blue-700 tracking-wide">
        🎉 Your Quiz Performance
      </h2>

      {/* Score Ring */}
      <div className="flex justify-center items-center mb-10">
        <div className="relative w-44 h-44">
          {/* Background Ring */}
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="88"
              cy="88"
              r="75"
              stroke="#e5e7eb"
              strokeWidth="12"
              fill="transparent"
            />
          </svg>

          {/* Animated Score Ring */}
          <svg className="absolute inset-0 w-full h-full transform -rotate-90">
            <circle
              cx="88"
              cy="88"
              r="75"
              strokeWidth="12"
              fill="transparent"
              className={`${getBarColor()} transition-all duration-[1400ms] ease-out`}
              strokeDasharray={2 * Math.PI * 75}
              strokeDashoffset={(2 * Math.PI * 75 * (100 - percentage)) / 100}
              strokeLinecap="round"
            />
          </svg>

          {/* Score Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-5xl font-bold text-gray-900">{percentage}%</p>
            <p className="text-gray-500 mt-1 text-sm tracking-wide">
              {score} correct / {total}
            </p>
          </div>
        </div>
      </div>

      {/* Medal Message */}
      <p className="text-2xl font-semibold text-center mb-12 text-gray-800">
        {getMedal()}
      </p>

      {/* Divider */}
      <div className="w-full h-[2px] bg-gray-200 mb-8"></div>

      {/* Summary Title */}
      <h3 className="text-xl font-bold mb-5 text-gray-700">📘 Detailed Answer Summary</h3>

      {/* Answer Cards */}
      <div className="max-h-[420px] overflow-auto space-y-5 pr-2">
        {questions.map((q) => {
          const userAns = answers[q.id];
          const isCorrect = userAns === q.answer;

          return (
            <div
              key={q.id}
              className={`p-5 rounded-xl shadow-md border-l-8 ${
                isCorrect
                  ? "border-green-500 bg-green-50"
                  : "border-red-500 bg-red-50"
              }`}
            >
              <p className="font-bold text-gray-900 text-lg mb-1 flex items-center gap-2">
                <span className="text-blue-700">{q.id}.</span> {q.question}
              </p>

              <p className={`text-sm mb-1 ${
                isCorrect ? "text-green-700" : "text-red-700"
              }`}>
                Your Answer: <strong>{userAns || "Not Answered"}</strong>
              </p>

              {!isCorrect && (
                <p className="text-sm text-gray-800">
                  Correct Answer: <strong className="text-black">{q.answer}</strong>
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* PDF Download Section */}
      <div className="text-center mt-12">
        <button
          onClick={downloadPDF}
          className="px-7 py-3 bg-blue-600 text-white text-lg font-semibold rounded-xl shadow hover:bg-blue-700 transition transform hover:scale-105"
        >
          📄 Download PDF
        </button>
        <p className="text-xs text-gray-500 mt-2">(Auto download in 5 seconds)</p>
      </div>
    </div>
  );
}
