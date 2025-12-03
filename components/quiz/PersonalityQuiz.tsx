'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { usePortfolioStore } from '@/lib/stores/portfolioStore';
import type { PersonalityStyle } from '@/lib/types';
import { Button } from '@/app/components/ui/Button';
import { Card } from '@/app/components/ui/Card';

interface Question {
  id: string;
  question: string;
  options: {
    label: string;
    styles: PersonalityStyle[];
  }[];
}

const questions: Question[] = [
  {
    id: 'style',
    question: 'What best describes your design style?',
    options: [
      { label: 'Clean and minimal', styles: ['minimal'] },
      { label: 'Bold and vibrant', styles: ['maximal'] },
      { label: 'Playful and fun', styles: ['playful'] },
      { label: 'Professional and serious', styles: ['serious'] },
    ],
  },
  {
    id: 'field',
    question: 'What field are you in?',
    options: [
      { label: 'Technology / Development', styles: ['tech'] },
      { label: 'Creative / Design', styles: ['creative'] },
      { label: 'Business / Corporate', styles: ['corporate'] },
      { label: 'Art / Photography', styles: ['artistic'] },
    ],
  },
  {
    id: 'vibe',
    question: 'What vibe do you want to convey?',
    options: [
      { label: 'Simple and elegant', styles: ['minimal', 'serious'] },
      { label: 'Energetic and bold', styles: ['maximal', 'playful'] },
      { label: 'Innovative and modern', styles: ['tech', 'creative'] },
      { label: 'Sophisticated and refined', styles: ['corporate', 'artistic'] },
    ],
  },
];

export function PersonalityQuiz() {
  const router = useRouter();
  const { createPortfolio } = usePortfolioStore();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedStyles, setSelectedStyles] = useState<PersonalityStyle[]>([]);
  const [portfolioName, setPortfolioName] = useState('');
  const [showNameInput, setShowNameInput] = useState(false);

  const handleAnswer = (styles: PersonalityStyle[]) => {
    const newStyles = [...selectedStyles, ...styles];
    setSelectedStyles(newStyles);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowNameInput(true);
    }
  };

  const handleCreate = () => {
    if (!portfolioName.trim()) return;

    // Get unique styles
    const uniqueStyles = Array.from(new Set(selectedStyles)) as PersonalityStyle[];
    
    createPortfolio(portfolioName, uniqueStyles);
    router.push('/builder');
  };

  if (showNameInput) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
        <Card className="w-full max-w-md">
          <div className="p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Almost there!
              </h2>
              <p className="text-gray-600">
                Give your portfolio a name
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Portfolio Name
              </label>
              <input
                type="text"
                value={portfolioName}
                onChange={(e) => setPortfolioName(e.target.value)}
                placeholder="My Portfolio"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => setShowNameInput(false)}
                variant="outline"
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={handleCreate}
                disabled={!portfolioName.trim()}
                className="flex-1"
              >
                Create Portfolio
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <Card className="w-full max-w-2xl">
        <div className="p-8 space-y-8">
          {/* Progress Bar */}
          <div>
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              {question.question}
            </h2>
            
            <div className="space-y-4">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option.styles)}
                  className="w-full p-6 text-left border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all duration-200"
                >
                  <span className="text-lg font-medium text-gray-900">
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

