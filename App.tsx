import React, { useState, useCallback, useRef, useEffect } from 'react';
import { storyData } from './constants';
import type { PageData } from './constants';

type OptionKey = 'A' | 'B' | 'C';

// Helper component for option buttons, defined outside App to prevent re-creation on re-renders
interface OptionButtonProps {
  optionKey: OptionKey;
  text: string;
  onClick: (key: OptionKey) => void;
  selectedAnswer: OptionKey | null;
  correctAnswer: OptionKey;
  isAnswered: boolean;
}

const OptionButton: React.FC<OptionButtonProps> = ({ optionKey, text, onClick, selectedAnswer, correctAnswer, isAnswered }) => {
  const getButtonClass = () => {
    if (!isAnswered) {
      return 'bg-white hover:bg-blue-100 text-blue-800';
    }
    if (optionKey === correctAnswer) {
      return 'bg-green-500 text-white transform scale-105 shadow-lg';
    }
    if (optionKey === selectedAnswer && optionKey !== correctAnswer) {
      return 'bg-red-500 text-white';
    }
    return 'bg-gray-200 text-gray-500 cursor-not-allowed';
  };

  return (
    <button
      onClick={() => onClick(optionKey)}
      disabled={isAnswered}
      className={`w-full text-left p-4 rounded-lg shadow-md transition-all duration-300 ease-in-out font-semibold ${getButtonClass()}`}
    >
      <span className="font-bold mr-2">{optionKey}.</span> {text}
    </button>
  );
};

// Helper component for feedback, defined outside App
interface FeedbackMessageProps {
  isCorrect: boolean;
  feedbackText: string;
}

const FeedbackMessage: React.FC<FeedbackMessageProps> = ({ isCorrect, feedbackText }) => {
  const bgColor = isCorrect ? 'bg-green-100 border-green-500' : 'bg-red-100 border-red-500';
  const textColor = isCorrect ? 'text-green-800' : 'text-red-800';
  
  return (
    <div className={`p-4 mt-4 rounded-lg border-l-4 ${bgColor} ${textColor}`}>
      <p>{feedbackText}</p>
    </div>
  );
};


export default function App() {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<OptionKey | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isReading, setIsReading] = useState(false);

  const correctSoundRef = useRef<HTMLAudioElement | null>(null);
  const incorrectSoundRef = useRef<HTMLAudioElement | null>(null);
  const pageTurnSoundRef = useRef<HTMLAudioElement | null>(null);
  const backgroundMusicRef = useRef<HTMLAudioElement | null>(null);
  const hasMusicStarted = useRef(false);

  useEffect(() => {
    correctSoundRef.current = new Audio('data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU9vT19xDgAIAFEAWgBbAGIAZABlAGYAZgBlAGYAZgBlAGQAZABjAGIAYQBeAFwAWgBZAFcAVQBUAFIAUgBRAFAATwBOAEwASwBJAEcARgBFAEUARABDAEIAQgBCAC8ALwAuAC0ALQAqACgAJwAlACIAIAAcABsAGgAYABcAFgAUABMAEgARAA8ADQAMAAoACAAFABIAAwAFAAcACgANAA8AEQASABQAFgAYABoAGwAcAB4AIAAiACQAJQAnACkAKgAsAC4ALwAxADMANAA2ADcAOQA6ADsAPAA+AD8AQQBCAEMARABFAEYARwBIAEkASgBMAA==');
    incorrectSoundRef.current = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAA//8/wD7APgA9wD0APcA+wD7APwA/AD8APwA/AD8APwA/AD8APwA/AD8APwA/AD8APwA=');
    pageTurnSoundRef.current = new Audio('data:audio/wav;base64,UklGRjIAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAZGF0YUYAAACH/v9V/v9h/v90/v9//v+B/v+G/v+M/v+R/v+Z/v+h/v+l/v+n/v+p/v+q/v+q/v+p/v+o/v+l/v+g/v+b/v+V/v+N/v+C/v97/v9s/v9h/v9T/v9H/v8+/v8w/v8o/v8c/v8W/v8P/v8I/v8E/v7//v7s/v7g/v7R/v7B/v63/v6p/v6f/v6b/v6V/v6N/v6C/v56/v5w/v5m/v5f/v5U/v5L/v5B/v45/v4v/v4j/v4c/v4Y/v4R/v4K/v4E/v3+/v3t/v3f/v3T/v3D/v25/v2r/v2h/v2c/v2X/v2P/v2E/v15/v1x/v1o/v1g/v1V/v1M/v1C/v07/v0x/v0m/v0e/v0a/v0T/v0M/v0F/v0A/vz8/vzr/vze/vzS/vzC/vy3/vys/vyh/vyc/vyW/vyP/vyE/v15/v1x/v1o/v1g/v1V/v1M/v1C/v07/v0x/v0m/v0e/v0a/v0T/v0M/v0F/v0A/vz8/vzr/vze/vzS/vzC/vy3/vys/vyh/vyc/vyW/vyP/vyE/v15/v1x/v1o/v1g/v1V/v1M/v1C/v07/v0x/v0m/v0e/v0a/v0T/v0M/v0F/v0A/v38/v3r/v3e/v3S/v3C/v23/v2s/v2h/v2c/v2W/v2P/v2E/v15/v1x/v1o/v1g/v1V/v1M/v1C/v07/v0x/v0m/v0e/v0a/v0T/v0M/v0F/v0A/v4A/v4F/v4M/v4T/v4a/v4e/v4m/v4x/v47/v4C/v4M/v4T/v4a/v4e/v4m/v4x/v47/v4C/v5M/v5V/v5g/v5o/v5x/v56/v5C/v6E/v6P/v6W/v6c/v6h/v6s/v63/v6C/v7C/v7S/v7e/v7r/v78/v7A/v8A/v8F/v8M/v8T/v8a/v8e/v8m/v8x/v87/v8C/v9C/v9M/v9V/v9g/v9o/v9x/v96/v9C/v+E/v+P/v+W/v+c/v+h/v+s/v+3/v+C/wDD/wDS/wDe/wDr/wD8/wA=');
    backgroundMusicRef.current = new Audio('data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU3LjgyLjEwMAAAAAAAAAAAAAAA//tAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABsAAAAzTEFNRTMuOTkuNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV-');
    backgroundMusicRef.current.loop = true;
    backgroundMusicRef.current.volume = 0.1;
  }, []);

  // Cleanup speech synthesis on component unmount or page change
  useEffect(() => {
    return () => {
      if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        setIsReading(false);
      }
    };
  }, [currentPageIndex]);


  const currentPageData: PageData = storyData[currentPageIndex];
  const isQuizFinished = isAnswered && currentPageIndex === storyData.length - 1;

  const handleReadAloud = useCallback(() => {
    if (isReading) {
      window.speechSynthesis.cancel();
      setIsReading(false);
      if (hasMusicStarted.current) {
        backgroundMusicRef.current?.play().catch(e => console.error("Error playing music:", e));
      }
    } else {
      backgroundMusicRef.current?.pause();
      const textToRead = currentPageData.storyText.join('，');
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = 'zh-CN';
      utterance.rate = 0.9;
      
      const onSpeechEnd = () => {
        setIsReading(false);
        if (hasMusicStarted.current) {
          backgroundMusicRef.current?.play().catch(e => console.error("Error playing music:", e));
        }
      };

      utterance.onend = onSpeechEnd;
      utterance.onerror = (e) => {
        console.error("Speech synthesis error:", e);
        onSpeechEnd();
      };

      window.speechSynthesis.speak(utterance);
      setIsReading(true);
    }
  }, [isReading, currentPageData]);

  const handleAnswerSelect = useCallback((option: OptionKey) => {
    if (isAnswered) return;

    if (!hasMusicStarted.current) {
      backgroundMusicRef.current?.play().catch(e => console.error("Error playing background music:", e));
      hasMusicStarted.current = true;
    }

    setSelectedAnswer(option);
    setIsAnswered(true);

    if (option === currentPageData.correctAnswer) {
      correctSoundRef.current?.play().catch(e => console.error("Error playing sound:", e));
    } else {
      incorrectSoundRef.current?.play().catch(e => console.error("Error playing sound:", e));
    }
  }, [isAnswered, currentPageData]);

  const handleNextPage = () => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      if (hasMusicStarted.current) {
        backgroundMusicRef.current?.play().catch(e => console.error("Error playing music:", e));
      }
    }
    setIsReading(false);

    if (currentPageIndex < storyData.length - 1) {
      pageTurnSoundRef.current?.play().catch(e => console.error("Error playing sound:", e));
      setCurrentPageIndex(prevIndex => prevIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    }
  };

  const restartQuiz = () => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      if (hasMusicStarted.current) {
        backgroundMusicRef.current?.play().catch(e => console.error("Error playing music:", e));
      }
    }
    setIsReading(false);
    pageTurnSoundRef.current?.play().catch(e => console.error("Error playing sound:", e));
    setCurrentPageIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
  }

  const isCorrect = selectedAnswer === currentPageData.correctAnswer;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl bg-amber-100 rounded-2xl shadow-2xl p-6 md:p-8 space-y-6">
        <header className="relative text-center">
           {!isQuizFinished && (
            <button
              onClick={restartQuiz}
              className="absolute top-0 right-0 px-3 py-1 bg-amber-200 text-amber-800 text-sm font-semibold rounded-full hover:bg-amber-300 transition-colors"
              aria-label="Restart Quiz"
            >
              重新开始 🔁
            </button>
          )}
          <h1 className="text-2xl md:text-3xl font-bold text-amber-800">📚 乐乐的感恩聚会 📚</h1>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
            <div className="bg-yellow-500 h-2.5 rounded-full" style={{ width: `${((currentPageIndex + (isAnswered ? 1 : 0)) / storyData.length) * 100}%` }}></div>
          </div>
        </header>

        {!isQuizFinished && (
          <div>
            <div className="bg-white p-4 rounded-lg shadow-inner">
              <div className="flex justify-between items-center mb-2">
                 <h2 className="font-bold text-lg text-amber-700">第 {currentPageData.pageNumber} 页</h2>
                 <button
                    onClick={handleReadAloud}
                    className="px-3 py-1 bg-sky-100 text-sky-800 text-lg font-semibold rounded-full hover:bg-sky-200 transition-colors disabled:opacity-50"
                    aria-label={isReading ? "停止朗读" : "朗读故事"}
                  >
                    {isReading ? '⏸️' : '🔊'}
                  </button>
              </div>
              {currentPageData.storyText.map((line, index) => (
                <p key={index} className="text-gray-700 mb-2">{line}</p>
              ))}
            </div>
          </div>
        )}
        
        {isQuizFinished ? (
          <div className="text-center py-10">
            <h2 className="text-3xl font-bold text-yellow-600 mb-4">你真棒！完成了所有问题！</h2>
            <p className="text-xl text-gray-700 mb-8">乐乐一定会为你感到骄傲！🐰💖</p>
            <button
              onClick={restartQuiz}
              className="px-8 py-3 bg-yellow-500 text-white font-bold rounded-full hover:bg-yellow-600 transition-transform transform hover:scale-105"
            >
              再读一遍
            </button>
          </div>
        ) : (
          <div className="bg-white/50 p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold text-blue-900 mb-4">{currentPageData.question}</h3>
            <div className="space-y-3">
              {(Object.keys(currentPageData.options) as OptionKey[]).map(key => (
                <OptionButton
                  key={key}
                  optionKey={key}
                  text={currentPageData.options[key]}
                  onClick={handleAnswerSelect}
                  selectedAnswer={selectedAnswer}
                  correctAnswer={currentPageData.correctAnswer}
                  isAnswered={isAnswered}
                />
              ))}
            </div>

            {isAnswered && (
              <div className="mt-4">
                <FeedbackMessage 
                  isCorrect={isCorrect} 
                  feedbackText={isCorrect ? currentPageData.feedback.correct : currentPageData.feedback.incorrect} 
                />
                <button
                  onClick={handleNextPage}
                  className="w-full mt-4 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-transform transform hover:scale-105"
                >
                  🌟 继续下一题吧！
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}