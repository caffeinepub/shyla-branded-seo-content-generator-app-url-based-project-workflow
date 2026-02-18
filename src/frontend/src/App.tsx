import { useState } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';
import LoginButton from './features/auth/LoginButton';
import ProfileSetupModal from './features/auth/ProfileSetupModal';
import ProjectListView from './features/projects/ProjectListView';
import ProjectWorkflow from './features/projects/ProjectWorkflow';
import { Heart } from 'lucide-react';

export type WorkflowStep = 'list' | 'create' | 'ingestion' | 'competitors' | 'generation' | 'export';

export interface ProjectDraft {
  id: string;
  title: string;
  url: string;
  notes: string;
  isService: boolean;
  ingestionSource?: 'url' | 'manual';
  extractedContent?: {
    title?: string;
    headings?: string[];
    text?: string;
  };
  competitors?: Array<{
    id: string;
    name: string;
    url?: string;
    price: number;
    currency: string;
    notes?: string;
  }>;
  allowCompetitorNames?: boolean;
  brandVoice?: {
    tone: string;
    audience: string;
    prohibitedTerms: string[];
  };
  generatedContent?: any;
}

function App() {
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const [currentStep, setCurrentStep] = useState<WorkflowStep>('list');
  const [currentProject, setCurrentProject] = useState<ProjectDraft | null>(null);

  const isAuthenticated = !!identity;

  const handleStartNewProject = () => {
    setCurrentProject(null);
    setCurrentStep('create');
  };

  const handleOpenProject = (projectId: string) => {
    setCurrentProject({ id: projectId } as ProjectDraft);
    setCurrentStep('generation');
  };

  const handleBackToList = () => {
    setCurrentProject(null);
    setCurrentStep('list');
  };

  const handleLogout = () => {
    queryClient.clear();
    setCurrentProject(null);
    setCurrentStep('list');
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-6xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
                S
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Shyla SEO</h1>
                <p className="text-xs text-muted-foreground">Content Generator</p>
              </div>
            </div>
            <LoginButton onLogout={handleLogout} />
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-6 max-w-6xl">
          <ProfileSetupModal />
          
          {currentStep === 'list' && (
            <ProjectListView
              onStartNew={handleStartNewProject}
              onOpenProject={handleOpenProject}
            />
          )}

          {currentStep !== 'list' && (
            <ProjectWorkflow
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
              currentProject={currentProject}
              setCurrentProject={setCurrentProject}
              onBackToList={handleBackToList}
              isAuthenticated={isAuthenticated}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-border mt-16 py-8 bg-card/30">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
              <p>© {new Date().getFullYear()} Shyla SEO Content Generator</p>
              <p className="flex items-center gap-1.5">
                Built with <Heart className="w-4 h-4 fill-primary text-primary" /> using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </footer>

        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
