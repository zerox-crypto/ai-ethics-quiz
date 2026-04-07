'use client';

import { useState, useCallback } from 'react';
import { questions } from '../data/questions';
import { AnswerChoice, QuizState } from '../types';
import { Timer } from './Timer';
import { QuizCard } from './QuizCard';
import { Trophy, RotateCcw, Sparkles } from 'lucide-react';

const TIMER_DURATION = 5;

export function Quiz() {
  const [state, setState] = useState<QuizState>({
    currentQuestionIndex: 0,
    selectedAnswer: null,
    score: 0,
    timeRemaining: TIMER_DURATION,
    showResult: false,
    canAnswer: true,
    isFinished: false
  });

  const currentQuestion = questions[state.currentQuestionIndex];
  const isLastQuestion = state.currentQuestionIndex === questions.length - 1;

  const handleSelectAnswer = useCallback((choice: AnswerChoice) => {
    if (!state.canAnswer || state.showResult) return;

    const isCorrect = choice === currentQuestion.correctAnswer;

    setState(prev => ({
      ...prev,
      selectedAnswer: choice,
      score: isCorrect ? prev.score + 1 : prev.score,
      showResult: true,
      canAnswer: false
    }));
  }, [state.canAnswer, state.showResult, currentQuestion.correctAnswer]);

  const handleTimeUp = useCallback(() => {
    if (!state.showResult) {
      setState(prev => ({
        ...prev,
        showResult: true,
        canAnswer: false
      }));
    }
  }, [state.showResult]);

  const handleNext = useCallback(() => {
    if (isLastQuestion) {
      setState(prev => ({
        ...prev,
        isFinished: true
      }));
    } else {
      setState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedAnswer: null,
        showResult: false,
        canAnswer: true,
        timeRemaining: TIMER_DURATION
      }));
    }
  }, [isLastQuestion]);

  const handleRestart = useCallback(() => {
    setState({
      currentQuestionIndex: 0,
      selectedAnswer: null,
      score: 0,
      timeRemaining: TIMER_DURATION,
      showResult: false,
      canAnswer: true,
      isFinished: false
    });
  }, []);

  // Results screen
  if (state.isFinished) {
    const percentage = Math.round((state.score / questions.length) * 100);
    const getMessage = () => {
      if (percentage >= 80) return { text: 'Excellent !', color: 'text-emerald-600', bg: 'bg-emerald-50' };
      if (percentage >= 60) return { text: 'Bien joué !', color: 'text-indigo-600', bg: 'bg-indigo-50' };
      if (percentage >= 40) return { text: 'Pas mal !', color: 'text-amber-600', bg: 'bg-amber-50' };
      return { text: 'À réviser !', color: 'text-rose-600', bg: 'bg-rose-50' };
    };
    const message = getMessage();

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center">
          <div className={`${message.bg} rounded-3xl p-12 shadow-lg border border-slate-200`}>
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white shadow-md mb-6">
              <Trophy className={`w-12 h-12 ${message.color}`} />
            </div>

            <h2 className={`text-3xl font-bold ${message.color} mb-2`}>
              {message.text}
            </h2>

            <div className="text-6xl font-bold text-slate-800 mb-2">
              {state.score}/{questions.length}
            </div>

            <p className="text-slate-500 mb-8">
              {percentage}% de bonnes réponses
            </p>

            <button
              onClick={handleRestart}
              className="flex items-center justify-center gap-2 w-full py-4 px-8
                bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl
                transition-colors duration-200 active:scale-95"
            >
              <RotateCcw className="w-5 h-5" />
              Recommencer le quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-indigo-500" />
            <span className="text-indigo-600 font-semibold tracking-wide uppercase text-sm">
              Quiz Éthique IA
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
            Utilisation Responsable de l'IA
          </h1>
          <p className="text-slate-500">
            Question {state.currentQuestionIndex + 1} sur {questions.length}
          </p>
        </header>

        {/* Progress Bar */}
        <div className="w-full max-w-md mx-auto mb-8">
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${((state.currentQuestionIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Timer */}
        {!state.showResult && (
          <Timer
            key={state.currentQuestionIndex}
            duration={TIMER_DURATION}
            onComplete={handleTimeUp}
            isRunning={state.canAnswer && !state.showResult}
          />
        )}

        {/* Quiz Card */}
        <QuizCard
          question={currentQuestion}
          selectedAnswer={state.selectedAnswer}
          showResult={state.showResult}
          canAnswer={state.canAnswer}
          onSelectAnswer={handleSelectAnswer}
          onNext={handleNext}
        />
      </div>
    </div>
  );
}
