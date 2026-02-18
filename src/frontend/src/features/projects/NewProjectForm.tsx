import { useState } from 'react';
import type { ProjectDraft } from '../../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

interface NewProjectFormProps {
  onNext: (project: ProjectDraft) => void;
}

export default function NewProjectForm({ onNext }: NewProjectFormProps) {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [isService, setIsService] = useState(false);

  const handleSubmit = () => {
    if (!url.trim()) {
      toast.error('Please enter a URL');
      return;
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch {
      toast.error('Please enter a valid URL');
      return;
    }

    const project: ProjectDraft = {
      id: `project-${Date.now()}`,
      title: title.trim() || 'Untitled Project',
      url: url.trim(),
      notes: notes.trim(),
      isService,
    };

    onNext(project);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Create New Project</CardTitle>
          <CardDescription>
            Enter the URL of the page you want to analyze and create SEO content for.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="url">Target Page URL *</Label>
            <Input
              id="url"
              type="url"
              placeholder="https://example.com/product-page"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              The URL of the competitor or reference page to analyze
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Project Title (optional)</Label>
            <Input
              id="title"
              placeholder="e.g., Summer Collection Landing Page"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea
              id="notes"
              placeholder="Product/service name, target keywords, target market, or any other relevant information..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
            />
          </div>

          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="space-y-0.5">
              <Label htmlFor="isService">Service (vs Product)</Label>
              <p className="text-xs text-muted-foreground">
                Toggle if this is for a service rather than a physical product
              </p>
            </div>
            <Switch
              id="isService"
              checked={isService}
              onCheckedChange={setIsService}
            />
          </div>

          <Button onClick={handleSubmit} className="w-full" size="lg">
            Continue to Content Ingestion
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
