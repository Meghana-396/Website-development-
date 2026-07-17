import React, { useState } from "react";
import { CheckCircle, XCircle, ArrowRight, Award, RotateCcw, Info } from "lucide-react";
import { QuizQuestion } from "../types";

interface QuizProps {
  questions: QuizQuestion[];
  onQuizComplete: (score: number) => void;
}

export default function Quiz({ questions, onQuizComplete }: QuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQuestion = questions[currentIdx];

  const handleOptionClick = (idx: number) => {
    if (isSubmitted) return;
    setSelectedAnswer(idx);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null || isSubmitted) return;

    setIsSubmitted(true);
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setIsSubmitted(false);

    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setQuizFinished(true);
      onQuizComplete(score + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0));
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  if (quizFinished) {
    const isPerfect = score === questions.length;
    const isPassing = score >= questions.length / 2;

    return (
      <div className="bg-white border border-slate-200 rounded-xl p-8 text-center shadow-md max-w-lg mx-auto">
        <div className="inline-flex p-4 bg-indigo-50 border border-indigo-100 rounded-full mb-5 text-indigo-600">
          <Award className="h-12 w-12 animate-pulse" />
        </div>
        
        <h3 className="text-2xl font-bold text-slate-900 font-sans mb-2">Quiz Completed!</h3>
        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
          {isPerfect
            ? "Flawless score! You are absorbing this knowledge like a coding machine! 🚀"
            : isPassing
            ? "Great effort! You've got a solid grasp on these basics."
            : "A solid try! Web development takes practice. Let's review and try again!"}
        </p>

        {/* Score Ring */}
        <div className="inline-block bg-slate-50 border border-slate-200 px-6 py-4 rounded-2xl mb-8">
          <span className="text-3xl font-bold text-indigo-600 font-mono">
            {score}
          </span>
          <span className="text-slate-400 font-mono text-sm mx-1">/</span>
          <span className="text-xl font-bold text-slate-700 font-mono">
            {questions.length}
          </span>
          <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mt-1">Correct Answers</p>
        </div>

        <div className="flex space-x-3 justify-center">
          <button
            onClick={handleRestart}
            className="flex items-center space-x-2 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-md overflow-hidden max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="bg-slate-50 px-6 py-3.5 border-b border-slate-200 flex justify-between items-center">
        <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
          Question {currentIdx + 1} of {questions.length}
        </span>
        <div className="w-1/3 bg-slate-200 h-2 rounded-full overflow-hidden">
          <div
            className="bg-indigo-600 h-full transition-all duration-300"
            style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="p-6">
        {/* Question Text */}
        <h4 className="text-base font-semibold text-slate-800 font-sans leading-relaxed mb-6">
          {currentQuestion.question}
        </h4>

        {/* Options List */}
        <div className="space-y-3 mb-6">
          {currentQuestion.options.map((option, idx) => {
            let borderStyle = "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-700";
            let prefixBg = "bg-slate-50 border-slate-200 text-slate-500";

            if (selectedAnswer === idx) {
              borderStyle = "border-indigo-600 bg-indigo-50/50 text-indigo-900";
              prefixBg = "bg-indigo-600 border-indigo-600 text-white";
            }

            if (isSubmitted) {
              if (idx === currentQuestion.correctAnswer) {
                borderStyle = "border-emerald-500 bg-emerald-50 text-emerald-900";
                prefixBg = "bg-emerald-600 border-emerald-600 text-white";
              } else if (selectedAnswer === idx) {
                borderStyle = "border-red-500 bg-red-50 text-red-900";
                prefixBg = "bg-red-600 border-red-600 text-white";
              } else {
                borderStyle = "border-slate-100 opacity-50 text-slate-400";
                prefixBg = "bg-slate-50 border-slate-100 text-slate-300";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionClick(idx)}
                disabled={isSubmitted}
                className={`w-full text-left p-4 rounded-xl border flex items-center space-x-3.5 transition text-xs font-medium cursor-pointer ${borderStyle}`}
              >
                <span className={`h-6 w-6 rounded-md border flex items-center justify-center font-mono text-xs font-bold ${prefixBg}`}>
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1 leading-normal">{option}</span>
                {isSubmitted && idx === currentQuestion.correctAnswer && (
                  <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                )}
                {isSubmitted && selectedAnswer === idx && idx !== currentQuestion.correctAnswer && (
                  <XCircle className="h-4 w-4 text-red-600 flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Answer Explanation */}
        {isSubmitted && (
          <div className="bg-indigo-50/70 border border-indigo-100 rounded-xl p-4 mb-6 flex items-start space-x-3 text-xs leading-relaxed text-indigo-900 animate-slide-down">
            <Info className="h-4 w-4 text-indigo-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold text-indigo-950 block mb-1">Did you know?</strong>
              <span>{currentQuestion.explanation}</span>
            </div>
          </div>
        )}

        {/* Buttons footer */}
        <div className="flex justify-end border-t border-slate-200 pt-4">
          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:bg-slate-100 disabled:text-slate-400 px-5 py-2.5 rounded-lg text-xs font-bold text-white transition flex items-center space-x-1.5 shadow-lg shadow-indigo-100"
            >
              <span>Submit Answer</span>
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 px-5 py-2.5 rounded-lg text-xs font-bold text-white transition flex items-center space-x-1.5 shadow-md shadow-indigo-100"
            >
              <span>{currentIdx < questions.length - 1 ? "Next Question" : "Finish Quiz"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
