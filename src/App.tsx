import React, { useState, useEffect } from 'react';
import lessons from './data/lessons.json';
import { useTypingEngine } from './hooks/useTypingEngine';
import { TypingArea } from './components/TypingArea';
import { Keyboard } from './components/Keyboard';
import { StatsPanel } from './components/StatsPanel';
import { LessonSelector } from './components/LessonSelector';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, RefreshCw, Keyboard as KeyboardIcon, GraduationCap, Settings2 } from 'lucide-react';

const App: React.FC = () => {
  const [currentLessonId, setCurrentLessonId] = useState(lessons[0].id);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [layout, setLayout] = useState<'qwerty' | 'azerty'>('azerty'); // Default to AZERTY for French users
  
  const currentLesson = lessons.find(l => l.id === currentLessonId) || lessons[0];
  
  // Adapt content if lessons are "Technical" (Levels 1-2)
  let content = currentLesson.content;
  if (layout === 'azerty' && currentLesson.level <= 2) {
    // Basic mapping for early lessons
    content = content
      .replace(/q/g, 'a').replace(/w/g, 'z').replace(/a/g, 'q').replace(/z/g, 'w')
      .replace(/;/g, 'm');
  }

  const { userInput, stats, reset, currentIndex } = useTypingEngine(content);

  useEffect(() => {
    if (stats.isFinished && !completedLessons.includes(currentLessonId)) {
      setCompletedLessons(prev => [...prev, currentLessonId]);
    }
  }, [stats.isFinished, currentLessonId, completedLessons]);

  const handleLessonSelect = (id: number) => {
    setCurrentLessonId(id);
    reset();
  };

  const currentTargetChar = currentLesson.content[currentIndex] || '';

  return (
    <div className="min-h-screen w-full bg-[#0f172a] text-white flex flex-col p-8 font-sans">
      {/* Header */}
      <header className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-linear-to-tr from-brand-primary to-brand-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-brand-primary/20">
            <KeyboardIcon className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-linear-to-r from-white to-white/60">
              DACTYL.IO
            </h1>
            <p className="text-xs font-bold text-brand-primary tracking-widest uppercase">Master the Keyboard</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => setLayout(l => l === 'qwerty' ? 'azerty' : 'qwerty')}
            className="flex items-center gap-2 px-4 py-2 glass rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition-colors"
          >
            <Settings2 className="w-4 h-4" />
            Clavier: {layout}
          </button>
          <div className="flex flex-col items-end">
            <span className="text-xs text-white/40 font-bold uppercase tracking-widest">Leçons terminées</span>
            <span className="text-xl font-black text-white">{completedLessons.length} / {lessons.length}</span>
          </div>
          <div className="w-12 h-12 rounded-full border-2 border-white/10 flex items-center justify-center relative">
             <GraduationCap className="w-6 h-6 text-white/40" />
             <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-correct rounded-full flex items-center justify-center text-[10px] font-bold">
               {Math.round((completedLessons.length / lessons.length) * 100)}%
             </div>
          </div>
        </div>
      </header>

      <main className="flex gap-8 max-w-7xl mx-auto w-full">
        {/* Left Side: Lesson Selector */}
        <aside className="hidden lg:block">
          <LessonSelector 
            currentLessonId={currentLessonId} 
            onSelectLesson={handleLessonSelect}
            completedLessons={completedLessons}
          />
        </aside>

        {/* Center: Main Work Area */}
        <section className="flex-1 flex flex-col items-center gap-8">
          <div className="w-full space-y-2 text-center lg:text-left">
            <h2 className="text-3xl font-black text-white">{currentLesson.title}</h2>
            <p className="text-white/60">{currentLesson.description}</p>
          </div>

          <AnimatePresence mode="wait">
            {!stats.isFinished ? (
              <motion.div 
                key="exercise"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="w-full flex flex-col items-center gap-8"
              >
                <TypingArea 
                  targetText={currentLesson.content} 
                  userInput={userInput} 
                  currentIndex={currentIndex}
                />
                
                <StatsPanel stats={stats} />

                <div className="w-full flex justify-center">
                  <Keyboard targetKey={content[currentIndex]} layout={layout} />
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="results"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full glass p-12 rounded-[3rem] flex flex-col items-center gap-8 text-center"
              >
                <div className="w-24 h-24 bg-correct/20 border-2 border-correct rounded-full flex items-center justify-center">
                  <Trophy className="w-12 h-12 text-correct" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-4xl font-black">Leçon Terminée !</h3>
                  <p className="text-white/60">Vous avez d'excellents résultats.</p>
                </div>

                <div className="grid grid-cols-2 gap-8 py-8">
                  <div className="flex flex-col">
                    <span className="text-5xl font-black text-brand-primary">{stats.wpm}</span>
                    <span className="text-sm font-bold opacity-40 uppercase tracking-widest">WPM</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-5xl font-black text-correct">{stats.accuracy}%</span>
                    <span className="text-sm font-bold opacity-40 uppercase tracking-widest">Précision</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={reset}
                    className="px-8 py-4 glass rounded-2xl font-bold flex items-center gap-2 hover:bg-white/10 transition-colors"
                  >
                    <RefreshCw className="w-5 h-5" />
                    Recommencer
                  </button>
                  <button 
                    onClick={() => {
                      const next = lessons.find(l => l.id === currentLessonId + 1);
                      if (next) handleLessonSelect(next.id);
                    }}
                    className="px-8 py-4 bg-brand-primary text-white rounded-2xl font-bold flex items-center gap-2 hover:translate-y-[-2px] transition-all shadow-lg shadow-brand-primary/20"
                  >
                    Leçon Suivante
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* Footer / Info */}
      <footer className="mt-12 text-center text-white/20 text-xs flex flex-col gap-2">
        <p>Utilisez votre clavier physique pour taper. Les touches sont mises en évidence sur le clavier virtuel.</p>
        <p className="font-mono opacity-50">Mode: {layout.toUpperCase()} | Lesson ID: {currentLessonId}</p>
      </footer>
    </div>
  );
};

export default App;
