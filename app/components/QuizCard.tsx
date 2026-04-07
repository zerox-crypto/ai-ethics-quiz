'use client';

import { AnswerChoice, Question } from '../types';
import { Illustration } from './Illustration';
import { CheckCircle, XCircle, AlertCircle, ArrowRight } from 'lucide-react';

interface QuizCardProps {
  question: Question;
  selectedAnswer: AnswerChoice | null;
  showResult: boolean;
  canAnswer: boolean;
  onSelectAnswer: (choice: AnswerChoice) => void;
  onNext: () => void;
}

const choiceLabels: Record<AnswerChoice, { label: string; color: string; icon: React.ReactNode }> = {
  a: {
    label: 'Autorisé',
    color: 'bg-emerald-500 hover:bg-emerald-600',
    icon: <CheckCircle className="w-5 h-5" />
  },
  b: {
    label: 'À vérifier',
    color: 'bg-amber-500 hover:bg-amber-600',
    icon: <AlertCircle className="w-5 h-5" />
  },
  c: {
    label: 'Interdit / Risqué',
    color: 'bg-rose-500 hover:bg-rose-600',
    icon: <XCircle className="w-5 h-5" />
  }
};

export function QuizCard({
  question,
  selectedAnswer,
  showResult,
  canAnswer,
  onSelectAnswer,
  onNext
}: QuizCardProps) {
  const getButtonStyle = (choice: AnswerChoice) => {
    if (!showResult) {
      const isSelected = selectedAnswer === choice;
      return `${choiceLabels[choice].color} ${isSelected ? 'ring-4 ring-white/50 scale-105' : ''}`;
    }

    if (choice === question.correctAnswer) {
      return 'bg-emerald-500 ring-4 ring-emerald-200';
    }

    if (selectedAnswer === choice && choice !== question.correctAnswer) {
      return 'bg-rose-500 ring-4 ring-rose-200 opacity-60';
    }

    return 'bg-slate-400 opacity-40';
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Illustration */}
      <div className="flex justify-center mb-8">
        <Illustration type={question.illustration} />
      </div>

      {/* Question */}
      <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-slate-100">
        <h2 className="text-xl md:text-2xl font-semibold text-slate-800 text-center leading-relaxed">
          &ldquo;{question.scenario}&rdquo;
        </h2>
      </div>

      {/* Answer Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {(Object.keys(choiceLabels) as AnswerChoice[]).map((choice) => (
          <button
            key={choice}
            onClick={() => canAnswer && !showResult && onSelectAnswer(choice)}
            disabled={!canAnswer || showResult}
            className={`
              relative flex flex-col items-center justify-center gap-2
              py-6 px-4 rounded-2xl text-white font-semibold
              transition-all duration-200 ease-out
              ${getButtonStyle(choice)}
              ${!canAnswer || showResult ? 'cursor-not-allowed' : 'cursor-pointer active:scale-95'}
            `}
          >
            {choiceLabels[choice].icon}
            <span className="text-lg">{choiceLabels[choice].label}</span>
            <span className="text-xs opacity-80 font-medium uppercase tracking-wider">
              {choice === 'a' ? 'Option A' : choice === 'b' ? 'Option B' : 'Option C'}
            </span>
          </button>
        ))}
      </div>

      {/* Result Section */}
      {showResult && (
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex items-start gap-4">
            <div className={`
              shrink-0 w-12 h-12 rounded-full flex items-center justify-center
              ${selectedAnswer === question.correctAnswer ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}
            `}>
              {selectedAnswer === question.correctAnswer ? (
                <CheckCircle className="w-6 h-6" />
              ) : (
                <XCircle className="w-6 h-6" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg text-slate-800 mb-2">
                {selectedAnswer === question.correctAnswer ? 'Bonne réponse !' : 'Pas tout à fait...'}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {question.explanation}
              </p>
            </div>
          </div>

          <button
            onClick={onNext}
            className="mt-6 w-full flex items-center justify-center gap-2 py-4 px-8
              bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl
              transition-colors duration-200 active:scale-95"
          >
            Question suivante
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
