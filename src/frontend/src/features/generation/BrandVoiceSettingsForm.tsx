import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

interface BrandVoice {
  tone: string;
  audience: string;
  prohibitedTerms: string[];
}

interface BrandVoiceSettingsFormProps {
  brandVoice: BrandVoice;
  onBrandVoiceChange: (brandVoice: BrandVoice) => void;
}

export default function BrandVoiceSettingsForm({
  brandVoice,
  onBrandVoiceChange,
}: BrandVoiceSettingsFormProps) {
  const [newTerm, setNewTerm] = useState('');

  const handleAddTerm = () => {
    if (newTerm.trim() && !brandVoice.prohibitedTerms.includes(newTerm.trim())) {
      onBrandVoiceChange({
        ...brandVoice,
        prohibitedTerms: [...brandVoice.prohibitedTerms, newTerm.trim()],
      });
      setNewTerm('');
    }
  };

  const handleRemoveTerm = (term: string) => {
    onBrandVoiceChange({
      ...brandVoice,
      prohibitedTerms: brandVoice.prohibitedTerms.filter((t) => t !== term),
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Brand Voice Settings</CardTitle>
        <CardDescription>Customize the tone and style of generated content</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="tone">Tone</Label>
          <Input
            id="tone"
            placeholder="e.g., professional, friendly, authoritative"
            value={brandVoice.tone}
            onChange={(e) => onBrandVoiceChange({ ...brandVoice, tone: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="audience">Target Audience</Label>
          <Input
            id="audience"
            placeholder="e.g., young professionals, families, businesses"
            value={brandVoice.audience}
            onChange={(e) => onBrandVoiceChange({ ...brandVoice, audience: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="prohibited">Prohibited Terms</Label>
          <div className="flex gap-2">
            <Input
              id="prohibited"
              placeholder="Add term to filter out"
              value={newTerm}
              onChange={(e) => setNewTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddTerm();
                }
              }}
            />
            <Button type="button" onClick={handleAddTerm} variant="secondary">
              Add
            </Button>
          </div>
          {brandVoice.prohibitedTerms.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {brandVoice.prohibitedTerms.map((term) => (
                <Badge key={term} variant="secondary" className="gap-1">
                  {term}
                  <button
                    onClick={() => handleRemoveTerm(term)}
                    className="ml-1 hover:text-destructive"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
