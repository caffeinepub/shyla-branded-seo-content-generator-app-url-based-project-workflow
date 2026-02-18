import { useState } from 'react';
import type { Competitor } from './competitorPricing';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

interface CompetitorPricingFormProps {
  competitors: Competitor[];
  onCompetitorsChange: (competitors: Competitor[]) => void;
  allowCompetitorNames: boolean;
  onAllowCompetitorNamesChange: (allow: boolean) => void;
}

export default function CompetitorPricingForm({
  competitors,
  onCompetitorsChange,
  allowCompetitorNames,
  onAllowCompetitorNamesChange,
}: CompetitorPricingFormProps) {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [notes, setNotes] = useState('');

  const handleAdd = () => {
    if (!name.trim()) {
      toast.error('Please enter competitor name');
      return;
    }
    if (!price || parseFloat(price) <= 0) {
      toast.error('Please enter a valid price');
      return;
    }

    const newCompetitor: Competitor = {
      id: `comp-${Date.now()}`,
      name: name.trim(),
      url: url.trim() || undefined,
      price: parseFloat(price),
      currency: currency.trim() || 'USD',
      notes: notes.trim() || undefined,
    };

    onCompetitorsChange([...competitors, newCompetitor]);
    
    // Reset form
    setName('');
    setUrl('');
    setPrice('');
    setNotes('');
    
    toast.success('Competitor added');
  };

  const handleRemove = (id: string) => {
    onCompetitorsChange(competitors.filter((c) => c.id !== id));
    toast.success('Competitor removed');
  };

  return (
    <div className="space-y-6">
      {/* Add Competitor Form */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Add Competitor</CardTitle>
          <CardDescription>Enter competitor pricing information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="comp-name">Competitor Name *</Label>
              <Input
                id="comp-name"
                placeholder="e.g., Competitor A"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="comp-url">URL (optional)</Label>
              <Input
                id="comp-url"
                type="url"
                placeholder="https://..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="comp-price">Price *</Label>
              <Input
                id="comp-price"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="comp-currency">Currency</Label>
              <Input
                id="comp-currency"
                placeholder="USD"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="comp-notes">Notes (optional)</Label>
            <Input
              id="comp-notes"
              placeholder="Additional information..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <Button onClick={handleAdd} className="w-full gap-2">
            <Plus className="w-4 h-4" />
            Add Competitor
          </Button>
        </CardContent>
      </Card>

      {/* Competitors List */}
      {competitors.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Competitors ({competitors.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Notes</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {competitors.map((comp) => (
                    <TableRow key={comp.id}>
                      <TableCell className="font-medium">{comp.name}</TableCell>
                      <TableCell>
                        {comp.price.toFixed(2)} {comp.currency}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {comp.notes || '-'}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemove(comp.id)}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Settings */}
      <div className="flex items-center justify-between p-4 border rounded-lg">
        <div className="space-y-0.5">
          <Label htmlFor="allow-names">Allow Competitor Names in Content</Label>
          <p className="text-xs text-muted-foreground">
            If enabled, generated content may reference competitor names
          </p>
        </div>
        <Switch
          id="allow-names"
          checked={allowCompetitorNames}
          onCheckedChange={onAllowCompetitorNamesChange}
        />
      </div>
    </div>
  );
}
