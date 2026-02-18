import { useState, useEffect } from 'react';
import type { ProjectDraft } from '../../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Loader2, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { ingestFromUrl } from '../ingestion/ingestFromUrl';
import ManualIngestionForm from '../ingestion/ManualIngestionForm';

interface ProjectIngestionStepProps {
  project: ProjectDraft;
  onNext: (project: ProjectDraft) => void;
  onBack: () => void;
}

export default function ProjectIngestionStep({ project, onNext, onBack }: ProjectIngestionStepProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [showManualForm, setShowManualForm] = useState(false);

  useEffect(() => {
    if (project.ingestionSource) {
      setStatus('success');
      return;
    }

    const attemptIngestion = async () => {
      setStatus('loading');
      try {
        const result = await ingestFromUrl(project.url);
        
        if (result.success && result.data) {
          const updatedProject: ProjectDraft = {
            ...project,
            ingestionSource: 'url',
            extractedContent: result.data,
          };
          setStatus('success');
          // Auto-advance after successful ingestion
          setTimeout(() => onNext(updatedProject), 1000);
        } else {
          setStatus('error');
          setErrorMessage(result.error || 'Failed to fetch content from URL');
          setShowManualForm(true);
        }
      } catch (error) {
        setStatus('error');
        setErrorMessage('An unexpected error occurred');
        setShowManualForm(true);
      }
    };

    attemptIngestion();
  }, []);

  const handleManualSubmit = (data: { title: string; headings: string[]; text: string }) => {
    const updatedProject: ProjectDraft = {
      ...project,
      ingestionSource: 'manual',
      extractedContent: data,
    };
    onNext(updatedProject);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Content Ingestion</CardTitle>
          <CardDescription>
            Extracting content from the provided URL
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Status Display */}
          <div className="flex items-center gap-3 p-4 border rounded-lg">
            {status === 'loading' && (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
                <div>
                  <p className="font-medium">Fetching content...</p>
                  <p className="text-sm text-muted-foreground">{project.url}</p>
                </div>
              </>
            )}
            
            {status === 'success' && (
              <>
                <CheckCircle2 className="w-5 h-5 text-chart-2" />
                <div className="flex-1">
                  <p className="font-medium">Content extracted successfully</p>
                  <p className="text-sm text-muted-foreground">
                    Source: <Badge variant="secondary" className="ml-1">{project.ingestionSource}</Badge>
                  </p>
                </div>
              </>
            )}
            
            {status === 'error' && (
              <>
                <XCircle className="w-5 h-5 text-destructive" />
                <div>
                  <p className="font-medium">Failed to fetch content</p>
                  <p className="text-sm text-muted-foreground">{errorMessage}</p>
                </div>
              </>
            )}
          </div>

          {/* Error Alert */}
          {status === 'error' && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                The URL could not be accessed (possibly due to CORS restrictions). Please paste the content manually below.
              </AlertDescription>
            </Alert>
          )}

          {/* Manual Form */}
          {showManualForm && (
            <ManualIngestionForm onSubmit={handleManualSubmit} />
          )}

          {/* Navigation */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={onBack}>
              Back
            </Button>
            {status === 'success' && (
              <Button onClick={() => onNext(project)} className="flex-1">
                Continue to Competitor Analysis
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
