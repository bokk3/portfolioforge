'use client';

import { usePortfolioStore } from '@/lib/stores/portfolioStore';
import { PersonalityQuiz } from '@/components/quiz/PersonalityQuiz';
import { useRouter } from 'next/navigation';
import { Button } from '@/app/components/ui/Button';
import { Card } from '@/app/components/ui/Card';
import { Plus, Sparkles, Code, Zap } from 'lucide-react';

export default function HomePage() {
  const { portfolios, setCurrentPortfolio } = usePortfolioStore();
  const router = useRouter();

  const handleStartNew = () => {
    router.push('/quiz');
  };

  const handleOpenPortfolio = (id: string) => {
    setCurrentPortfolio(id);
    router.push('/builder');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            The Anti-Template Portfolio Builder
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            PortfolioForge
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Generate unique, code-based portfolios that reflect your personality.
            No templates. Just you.
          </p>
          <Button size="lg" onClick={handleStartNew}>
            <Plus className="w-5 h-5 mr-2" />
            Create New Portfolio
          </Button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Card className="p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Personality-Driven
            </h3>
            <p className="text-gray-600">
              Answer a quick quiz and get a custom design that matches your style
            </p>
          </Card>

          <Card className="p-6">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Code className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Code-Based
            </h3>
            <p className="text-gray-600">
              Export clean, production-ready Next.js code. Own your portfolio.
            </p>
          </Card>

          <Card className="p-6">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              One-Click Deploy
            </h3>
            <p className="text-gray-600">
              Deploy directly to Vercel or Netlify with a single click
            </p>
          </Card>
        </div>

        {/* Existing Portfolios */}
        {portfolios.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Your Portfolios
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolios.map((portfolio) => (
                <Card
                  key={portfolio.id}
                  className="p-6 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleOpenPortfolio(portfolio.id)}
                >
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {portfolio.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {portfolio.components.length} components • {portfolio.projects.length} projects
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {portfolio.personality.styles.slice(0, 3).map((style) => (
                      <span
                        key={style}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                      >
                        {style}
                      </span>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
