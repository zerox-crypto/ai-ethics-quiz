'use client';

import { BookOpen, FileText, Pencil, Edit3, GraduationCap, Ban } from 'lucide-react';

interface IllustrationProps {
  type: string;
  size?: number;
}

const illustrationMap: Record<string, React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>> = {
 '📚': BookOpen,
  '📄': FileText,
  '✏️': Pencil,
  '📝': Edit3,
  '🎓': GraduationCap,
  '🚫': Ban,
};

export function Illustration({ type, size = 120 }: IllustrationProps) {
  const Icon = illustrationMap[type] || BookOpen;

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl transform rotate-6 opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-3xl transform -rotate-3 opacity-40" />
      <div className="relative bg-white rounded-3xl p-8 shadow-lg border border-slate-100">
        <Icon size={size} className="text-indigo-600" strokeWidth={1.5} />
      </div>
    </div>
  );
}
