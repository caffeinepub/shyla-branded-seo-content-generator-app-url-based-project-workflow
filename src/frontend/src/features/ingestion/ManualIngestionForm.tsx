import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface ManualIngestionFormProps {
  onSubmit: (data: { title: string; headings: string[]; text: string }) => void;
}

export default function ManualIngestionForm({ onSubmit }: ManualIngestionFormProps) {
  const [title, setTitle] = useState('');
  const [headingsText, setHeadingsText] = useState('');
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (!text.trim()) {
      toast.error('Please paste the page content');
      return;
    }

    const headings = headingsText
      .split('\n')
      .map((h) => h.trim())
      .filter((h) => h.length > 0);

    onSubmit({
      title: title.trim(),
      headings,
      text: text.trim(),
    });
  };

  return (
    <Card className="border-dashed">
      <CardHeader>
        <CardTitle className="text-lg">Manual Content Entry</CardTitle>
        <CardDescription>
          Paste the content from the page manually
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="manual-title">Page Title</Label>
          <Input
            id="manual-title"
            placeholder="Enter the page title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="manual-headings">Main Headings (one per line)</Label>
          <Textarea
            id="manual-headings"
            placeholder="Heading 1&#10;Heading 2&#10;Heading 3"
            value={headingsText}
            onChange={(e) => setHeadingsText(e.target.value)}
            rows={4}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="manual-text">Page Content *</Label>
          <Textarea
            id="manual-text"
            placeholder="Paste the main text content from the page..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={8}
          />
        </div>

        <Button onClick={handleSubmit} className="w-full">
          Continue with Manual Content
        </Button>
      </CardContent>
    </Card>
  );
}
