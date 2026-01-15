import React from 'react';
import lessons from '../data/lessons.json';
import { BookOpen, ChevronRight, CheckCircle } from 'lucide-react';

interface LessonSelectorProps {
  currentLessonId: number;
  onSelectLesson: (id: number) => void;
  completedLessons: number[];
}

export const LessonSelector: React.FC<LessonSelectorProps> = ({ currentLessonId, onSelectLesson, completedLessons }) => {
  return (
    <div className="w-full max-w-md glass rounded-3xl overflow-hidden flex flex-col border-white/5">
      <div className="p-6 border-b border-white/10 bg-white/5">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-brand-primary" />
          Leçons
        </h2>
        <p className="text-sm text-white/40 mt-1">Progression structurée</p>
      </div>
      <div className="flex-1 overflow-y-auto max-h-[500px] p-2 space-y-2">
        {lessons.map((lesson) => (
          <button
            key={lesson.id}
            onClick={() => onSelectLesson(lesson.id)}
            className={`w-full text-left p-4 rounded-2xl transition-all duration-200 flex items-center justify-between group ${
              currentLessonId === lesson.id 
                ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                : 'hover:bg-white/5 text-white/60'
            }`}
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-xs opacity-60 font-semibold uppercase">Niveau {lesson.level}</span>
              <span className="font-medium">{lesson.title}</span>
            </div>
            <div className="flex items-center gap-2">
              {completedLessons.includes(lesson.id) && (
                <CheckCircle className={`w-4 h-4 ${currentLessonId === lesson.id ? 'text-white' : 'text-green-500'}`} />
              )}
              <ChevronRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${
                currentLessonId === lesson.id ? 'opacity-100' : 'opacity-20'
              }`} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
