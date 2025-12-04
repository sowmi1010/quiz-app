import React, { useState } from "react";
import Quiz from "./components/Quiz";
import Result from "./pages/Result";
import questions from "./data/questions";

export default function App() {
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState({});

  return (
    <div className="max-w-4xl mx-auto mt-12 p-6">

      <h1 className="text-3xl font-extrabold text-center mb-8 text-blue-700 drop-shadow-sm">
         Web Development Quiz — 50 Questions
      </h1>

      {!finished ? (
        <Quiz
          questions={questions}
          onFinish={(ans) => {
            setAnswers(ans);
            setFinished(true);
          }}
        />
      ) : (
        <Result answers={answers} />
      )}
    </div>
  );
}
