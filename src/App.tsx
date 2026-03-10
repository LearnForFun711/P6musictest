import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, CheckCircle2, XCircle, RefreshCw, Trophy, ChevronRight, Info, HelpCircle } from 'lucide-react';
import { SheetMusic } from './components/SheetMusic';
import { RecorderFingering } from './components/RecorderFingering';
import { generateQuestions } from './utils';
import { Question, Category } from './types';

export default function App() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [showInstruction, setShowInstruction] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [view, setView] = useState<'start' | 'instruction' | 'quiz' | 'result' | 'library'>('start');
  const [playCount, setPlayCount] = useState(0);

  const categories: Category[] = [
    { 
      id: 'all', 
      name: '全部混合', 
      description: '隨機抽取所有類別的題目進行綜合練習。',
      instruction: '這個模式會從所有類別中隨機抽取 10 題。請根據每題的提示進行回答。',
      icon: 'Music' 
    },
    { 
      id: '音名與唱名', 
      name: '音名與唱名', 
      description: '練習辨認五線譜上的音名 (C, D, E...)、唱名 (Do, Re, Mi...) 以及基本和弦。',
      instruction: '請觀察五線譜上的音符位置。音名請選擇 C, D, E 等字母；唱名請選擇 Do, Re, Mi 等。和弦分析題請觀察一組音符的組成。',
      icon: 'Music' 
    },
    { 
      id: '音程', 
      name: '音程練習', 
      description: '辨認兩個音符之間的距離（2度、3度等）。',
      instruction: '計算兩個音符之間的度數。包括起始音和結束音。例如 C 到 E 是 3 度（C, D, E）。',
      icon: 'Music' 
    },
    { 
      id: '牧童笛', 
      name: '牧童笛指法', 
      description: '練習辨認高音牧童笛的常用指法。',
      instruction: '觀察圖中的黑點（代表按住的孔）和白點（代表放開的孔）。T 代表拇指孔，1-7 代表手指孔。請選出正確的音名。',
      icon: 'Music' 
    },
    { 
      id: '拍號與節奏', 
      name: '拍號與節奏', 
      description: '聆聽節奏並從選項中選出正確的節奏型。',
      instruction: '點擊播放按鈕聆聽節奏。你最多可以聆聽兩次。聽完後，請從下方的選項中選出與你聽到的節奏相符的樂譜。題目包含八分音符、附點、三連音等。',
      icon: 'Music' 
    },
    { 
      id: '聆聽', 
      name: '聆聽練習', 
      description: '聆聽音樂片段並回答關於速度、氣氛及特色的問題。',
      instruction: '點擊「播放」按鈕聆聽音樂。每段音樂可能會有 3-5 條相關題目，請仔細聆聽旋律、節奏和速度感。',
      icon: 'Music' 
    },
    { 
      id: '綜合歌曲分析', 
      name: '綜合歌曲分析', 
      description: '分析完整歌曲的調性、拍號及結構。',
      instruction: '觀察整首歌曲的樂譜。注意調號（升降號）來判斷大調，注意開頭的拍號，以及樂句的重複規律。',
      icon: 'Music' 
    },
    { 
      id: '音樂常識', 
      name: '音樂常識', 
      description: '涵蓋樂器分類、樂曲結構及音樂術語（一至三級樂理）。',
      instruction: '這部分測試你的音樂常識。包括樂器家族（拉弦、木管等）、音樂形式（二段體等）以及常用的力度和速度術語。',
      icon: 'Music' 
    },
    { 
      id: '力度記號', 
      name: '力度記號', 
      description: '練習辨認各種強弱記號及其含義。',
      instruction: '選出音樂符號（如 f, p, cresc.）所代表的正確中文意思。',
      icon: 'Music' 
    },
    { 
      id: '聽音辨譜', 
      name: '聽音辨譜', 
      description: '聆聽旋律或節奏並從選項中選出正確的樂譜。',
      instruction: '點擊播放按鈕聆聽。你最多可以聆聽兩次。聽完後，請從下方的選項中選出與你聽到的內容相符的樂譜。',
      icon: 'Music' 
    },
  ];

  const startQuiz = (catId: string) => {
    setSelectedCategory(catId);
    setView('instruction');
  };

  const startPractice = () => {
    const filtered = generateQuestions(selectedCategory);
    let finalQuestions: Question[] = [];

    if (selectedCategory === 'all') {
      // For mixed, we can just shuffle everything
      const flattened: Question[] = [];
      filtered.forEach(item => {
        if ('questions' in item) flattened.push(...item.questions);
        else flattened.push(item);
      });
      finalQuestions = flattened.sort(() => 0.5 - Math.random()).slice(0, 10);
    } else {
      // For specific categories, keep groups together but shuffle the order of groups/questions
      const shuffledItems = [...filtered].sort(() => 0.5 - Math.random());
      shuffledItems.forEach(item => {
        if ('questions' in item) finalQuestions.push(...item.questions);
        else finalQuestions.push(item);
      });
      // Limit to 10 if too many
      finalQuestions = finalQuestions.slice(0, 10);
    }

    setQuestions(finalQuestions);
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setPlayCount(0);
    setView('quiz');
  };

  const currentQuestion = questions[currentIndex];

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === currentQuestion.answer) {
      setScore(s => s + 1);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setPlayCount(0);
    } else {
      setView('result');
    }
  };

  const restartQuiz = () => {
    setView('start');
  };

  if (view === 'start') {
    return (
      <div className="min-h-screen bg-[#F5F2ED] flex items-center justify-center p-6 font-sans">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl w-full bg-white rounded-3xl p-10 shadow-xl border border-stone-200"
        >
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Music className="w-10 h-10 text-emerald-600" />
            </div>
            <h1 className="text-4xl font-bold text-stone-900 mb-4 font-serif">樂理複習小助手</h1>
            <p className="text-stone-600 leading-relaxed">
              請選擇一個練習類別開始複習。每個類別包含隨機題目，助你掌握基礎樂理。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {categories.map((cat) => (
              <button 
                key={cat.id}
                onClick={() => startQuiz(cat.id)}
                className="flex items-center gap-4 p-5 bg-stone-50 rounded-2xl border border-stone-100 hover:border-emerald-300 hover:bg-emerald-50 transition-all text-left group"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:bg-emerald-100 transition-colors">
                  <Music className="w-6 h-6 text-stone-400 group-hover:text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900">{cat.name}</h3>
                  <p className="text-xs text-stone-500 line-clamp-1">{cat.description}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="border-t border-stone-100 pt-8 flex justify-center">
            <button 
              onClick={() => setView('library')}
              className="flex items-center gap-2 px-6 py-3 bg-stone-900 text-white rounded-full font-bold hover:bg-stone-800 transition-all shadow-lg hover:shadow-xl active:scale-95"
            >
              <Music className="w-5 h-5" /> 瀏覽歌曲庫 (Song Library)
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (view === 'library') {
    const FULL_SONGS = [
      {
        name: 'Tina, Singu (南非民歌)',
        abc: 'X:1\nT:Tina, Singu\nM:2/4\nL:1/8\nK:G\nd2 d2 | d2 d2 | d e d c | B2 G2 | A A A A | A2 A2 | A B A G | F2 D2 |]'
      },
      {
        name: 'The Meadowlands (捷克民歌)',
        abc: 'X:1\nT:The Meadowlands\nM:4/4\nL:1/4\nK:G\nD | G G G G | G F E D | E E E E | E D C B, |]'
      },
      {
        name: 'Little Bees (小蜜蜂)',
        abc: 'X:1\nT:Little Bees\nM:2/4\nL:1/4\nK:G\nd B | B2 | c A | A2 | G A | B c | d d | d2 |]'
      },
      {
        name: 'Ode to Joy (歡樂頌)',
        abc: 'X:1\nT:Ode to Joy\nM:4/4\nL:1/4\nK:C\nE E F G | G F E D | C C D E | E>D D2 |]'
      },
      {
        name: 'Twinkle Twinkle Little Star',
        abc: 'X:1\nT:Twinkle Twinkle\nM:4/4\nL:1/4\nK:C\nC C G G | A A G2 | F F E E | D D C2 |]'
      },
      {
        name: 'London Bridge is Falling Down',
        abc: 'X:1\nT:London Bridge\nM:4/4\nL:1/4\nK:F\nG A G F | E F G2 | D E F2 | E F G2 |]'
      },
      {
        name: 'Lavender\'s Blue',
        abc: 'X:1\nT:Lavender\'s Blue\nM:3/4\nL:1/4\nK:Bb\nF | B B B | B A G | F G A | B2 |]'
      }
    ];

    return (
      <div className="min-h-screen bg-[#F5F2ED] py-12 px-6 font-sans">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-stone-900 font-serif">歌曲庫 (Song Library)</h1>
            <button 
              onClick={() => setView('start')}
              className="px-6 py-2 bg-stone-200 text-stone-700 rounded-full font-bold hover:bg-stone-300 transition-all"
            >
              返回主頁
            </button>
          </div>

          <div className="grid gap-8">
            {FULL_SONGS.map((song, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-lg border border-stone-200"
              >
                <h2 className="text-xl font-bold mb-4 text-emerald-600">{song.name}</h2>
                <SheetMusic abc={song.abc} id={`lib-song-${idx}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (view === 'instruction') {
    const cat = categories.find(c => c.id === selectedCategory)!;
    return (
      <div className="min-h-screen bg-[#F5F2ED] flex items-center justify-center p-6 font-sans">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full bg-white rounded-3xl p-10 shadow-xl border border-stone-200"
        >
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2 block">練習說明</span>
            <h2 className="text-3xl font-bold text-stone-900 mb-4 font-serif">{cat.name}</h2>
            <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
              <p className="text-stone-800 leading-relaxed whitespace-pre-line">
                {cat.instruction}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={() => setShowInstruction(false)}
              className="flex-1 py-4 bg-stone-100 text-stone-600 rounded-2xl font-semibold hover:bg-stone-200 transition-colors"
            >
              返回
            </button>
            <button 
              onClick={startPractice}
              className="flex-[2] py-4 bg-stone-900 text-white rounded-2xl font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-2"
            >
              開始練習 <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (view === 'result') {
    return (
      <div className="min-h-screen bg-[#F5F2ED] flex items-center justify-center p-6">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl border border-stone-200 text-center"
        >
          <Trophy className="w-16 h-16 text-amber-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-stone-900 mb-2">練習完成！</h2>
          <div className="text-5xl font-black text-emerald-600 mb-6">{score} / {questions.length}</div>
          <p className="text-stone-600 mb-8">
            {score === questions.length ? '太棒了！你對樂理知識掌握得非常完美！' : 
             score >= questions.length / 2 ? '做得不錯！繼續努力，你會更進步。' : 
             '沒關係，多練習幾次就會記住了！'}
          </p>
          <button 
            onClick={restartQuiz}
            className="w-full py-4 bg-stone-900 text-white rounded-2xl font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-2"
          >
            再試一次 <RefreshCw className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F2ED] py-12 px-6 font-sans text-stone-900">
      <div className="max-w-2xl mx-auto">
        {/* Progress Header */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-stone-400">Question</span>
            <h2 className="text-2xl font-bold font-serif">{currentIndex + 1} <span className="text-stone-300">/ {questions.length}</span></h2>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold uppercase tracking-widest text-stone-400">Score</span>
            <div className="text-2xl font-bold text-emerald-600">{score}</div>
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentIndex}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="bg-white rounded-3xl p-8 shadow-lg border border-stone-200"
          >
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-100 rounded-full text-xs font-bold text-stone-500 mb-4 uppercase tracking-wider">
                <HelpCircle className="w-3 h-3" /> {currentQuestion.category}
              </div>
              <h3 className="text-xl font-semibold leading-snug">{currentQuestion.question}</h3>
            </div>

            {/* Visual Aid (Sheet Music or Recorder) */}
            {(currentQuestion.abc || currentQuestion.recorderFingering) && (
              <div className="mb-8 flex flex-col items-center">
                {currentQuestion.abc && (
                  <div className="w-full">
                    {(currentQuestion.type === 'listening' || currentQuestion.type === 'dictation' || currentQuestion.type === 'rhythm-dictation') && (
                      <div className="mb-4 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white">
                            <Music className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-emerald-900">
                              {(currentQuestion.type === 'dictation' || currentQuestion.type === 'rhythm-dictation') ? '聽音辨譜練習' : '音樂片段'}
                            </p>
                            <p className="text-xs text-emerald-700">
                              {(currentQuestion.type === 'dictation' || currentQuestion.type === 'rhythm-dictation') 
                                ? `請聆聽旋律 (已播放 ${playCount}/2 次)` 
                                : '點擊下方按鈕聆聽旋律'}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                    {(currentQuestion.type === 'dictation' || currentQuestion.type === 'rhythm-dictation') ? (
                      <div className="flex justify-center">
                        {!isAnswered && playCount < 2 ? (
                          <SheetMusic 
                            abc={currentQuestion.abc} 
                            id={`music-${currentIndex}`} 
                            showScore={false} 
                            onPlayEnded={() => setPlayCount(prev => prev + 1)}
                          />
                        ) : (
                          <div className="text-center p-8 bg-stone-50 rounded-2xl border border-dashed border-stone-200 w-full">
                            <p className="text-stone-400 font-medium">
                              {isAnswered ? '已顯示答案' : '已達到播放次數上限，請選擇答案'}
                            </p>
                            {isAnswered && (
                              <div className="mt-4">
                                <SheetMusic abc={currentQuestion.abc} id={`music-ans-${currentIndex}`} showAudio={false} />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ) : (
                      <SheetMusic abc={currentQuestion.abc} id={`music-${currentIndex}`} />
                    )}
                  </div>
                )}
                {currentQuestion.recorderFingering && <RecorderFingering fingering={currentQuestion.recorderFingering} />}
              </div>
            )}

            {/* Options */}
            <div className={`grid gap-3 ${currentQuestion.renderOptionsAsMusic ? 'grid-cols-2' : 'grid-cols-1'}`}>
              {currentQuestion.options.map((option, idx) => {
                const isCorrect = idx === currentQuestion.answer;
                const isSelected = idx === selectedOption;
                
                let buttonClass = "w-full p-4 rounded-2xl text-left transition-all border-2 flex justify-between items-center ";
                if (!isAnswered) {
                  buttonClass += "border-stone-100 hover:border-stone-300 hover:bg-stone-50";
                } else {
                  if (isCorrect) buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-700";
                  else if (isSelected) buttonClass += "border-red-500 bg-red-50 text-red-700";
                  else buttonClass += "border-stone-100 opacity-50";
                }

                return (
                  <button 
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    disabled={isAnswered}
                    className={buttonClass}
                  >
                    {currentQuestion.renderOptionsAsMusic ? (
                      <div className="w-full flex justify-center py-2">
                        <SheetMusic abc={option} id={`opt-${currentIndex}-${idx}`} showAudio={false} />
                      </div>
                    ) : (
                      <span className="font-medium">{option}</span>
                    )}
                    {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 ml-2" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-500 shrink-0 ml-2" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {isAnswered && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="mt-8 p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3"
              >
                <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-amber-900 font-medium mb-1">解析</p>
                  <p className="text-sm text-amber-800 leading-relaxed">{currentQuestion.explanation}</p>
                </div>
              </motion.div>
            )}

            {/* Next Button */}
            {isAnswered && (
              <motion.button
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                onClick={nextQuestion}
                className="w-full mt-8 py-4 bg-stone-900 text-white rounded-2xl font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-2"
              >
                {currentIndex === questions.length - 1 ? '查看結果' : '下一題'} <ChevronRight className="w-5 h-5" />
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
