'use client';

import { usePortfolioStore } from '@/lib/stores/portfolioStore';
import { renderComponent } from '@/components/sections';
import { Button } from '@/app/components/ui/Button';
import { Card } from '@/app/components/ui/Card';
import { Plus, Eye, Download, Settings } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const AVAILABLE_COMPONENTS = [
  { type: 'hero', label: 'Hero Section', description: 'Introduction section with your name and title' },
  { type: 'about', label: 'About', description: 'Tell your story' },
  { type: 'project-grid', label: 'Project Grid', description: 'Showcase your projects' },
] as const;

export default function BuilderPage() {
  const router = useRouter();
  const { currentPortfolio, addComponent, components } = usePortfolioStore();
  const [showComponentMenu, setShowComponentMenu] = useState(false);

  if (!currentPortfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <p className="text-gray-600 mb-4">No portfolio selected</p>
          <Button onClick={() => router.push('/')}>Go Home</Button>
        </Card>
      </div>
    );
  }

  const palette = currentPortfolio.personality.colorPalette;

  return (
    <div className="min-h-screen" style={{ backgroundColor: palette.background }}>
      {/* Toolbar */}
      <div
        className="border-b sticky top-0 z-10"
        style={{
          backgroundColor: palette.muted,
          borderColor: palette.foreground + '20',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold" style={{ color: palette.primary }}>
                {currentPortfolio.name}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowComponentMenu(!showComponentMenu)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Component
              </Button>
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Component Menu */}
      {showComponentMenu && (
        <div className="absolute top-16 right-4 z-20">
          <Card className="w-64">
            <div className="p-2">
              <h3 className="px-3 py-2 text-sm font-semibold text-gray-700">
                Add Component
              </h3>
              <div className="space-y-1">
                {AVAILABLE_COMPONENTS.map((comp) => (
                  <button
                    key={comp.type}
                    onClick={() => {
                      addComponent(comp.type as any);
                      setShowComponentMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded text-sm"
                  >
                    <div className="font-medium text-gray-900">{comp.label}</div>
                    <div className="text-xs text-gray-500">{comp.description}</div>
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Preview */}
      <div>
        {currentPortfolio.components.length === 0 ? (
          <div className="min-h-screen flex items-center justify-center">
            <Card className="p-12 text-center max-w-md">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Start Building
              </h2>
              <p className="text-gray-600 mb-6">
                Add your first component to start building your portfolio
              </p>
              <Button onClick={() => setShowComponentMenu(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Component
              </Button>
            </Card>
          </div>
        ) : (
          <div>
            {currentPortfolio.components
              .sort((a, b) => a.order - b.order)
              .map((component) => renderComponent(component))}
          </div>
        )}
      </div>
    </div>
  );
}

