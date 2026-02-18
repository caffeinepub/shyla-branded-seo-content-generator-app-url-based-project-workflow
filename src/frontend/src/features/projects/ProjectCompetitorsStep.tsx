import { useState } from 'react';
import type { ProjectDraft } from '../../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import CompetitorPricingForm from '../competitors/CompetitorPricingForm';
import { calculateCompetitorStats } from '../competitors/competitorPricing';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface ProjectCompetitorsStepProps {
  project: ProjectDraft;
  onNext: (project: ProjectDraft) => void;
  onBack: () => void;
}

export default function ProjectCompetitorsStep({ project, onNext, onBack }: ProjectCompetitorsStepProps) {
  const [competitors, setCompetitors] = useState(project.competitors || []);
  const [allowCompetitorNames, setAllowCompetitorNames] = useState(project.allowCompetitorNames ?? false);

  const stats = calculateCompetitorStats(competitors);

  const handleContinue = () => {
    const updatedProject: ProjectDraft = {
      ...project,
      competitors,
      allowCompetitorNames,
    };
    onNext(updatedProject);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Competitor Pricing Analysis</CardTitle>
          <CardDescription>
            Add competitor pricing information to help position your content effectively
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <CompetitorPricingForm
            competitors={competitors}
            onCompetitorsChange={setCompetitors}
            allowCompetitorNames={allowCompetitorNames}
            onAllowCompetitorNamesChange={setAllowCompetitorNames}
          />

          {/* Stats Summary */}
          {competitors.length > 0 && stats && (
            <div className="border rounded-lg p-4 space-y-4 bg-muted/30">
              <h4 className="font-semibold">Pricing Analysis</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Minimum</p>
                  <p className="text-lg font-semibold">{stats.min.toFixed(2)} {stats.currency}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Average</p>
                  <p className="text-lg font-semibold">{stats.avg.toFixed(2)} {stats.currency}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Maximum</p>
                  <p className="text-lg font-semibold">{stats.max.toFixed(2)} {stats.currency}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Count</p>
                  <p className="text-lg font-semibold">{stats.count}</p>
                </div>
              </div>
              
              {stats.suggestedRange && (
                <div className="pt-2 border-t">
                  <p className="text-sm font-medium mb-2">Suggested Positioning</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="gap-1">
                      <TrendingDown className="w-3 h-3" />
                      Value: {stats.suggestedRange.value.min.toFixed(2)} - {stats.suggestedRange.value.max.toFixed(2)}
                    </Badge>
                    <Badge variant="outline" className="gap-1">
                      <Minus className="w-3 h-3" />
                      Mid: {stats.suggestedRange.mid.min.toFixed(2)} - {stats.suggestedRange.mid.max.toFixed(2)}
                    </Badge>
                    <Badge variant="outline" className="gap-1">
                      <TrendingUp className="w-3 h-3" />
                      Premium: {stats.suggestedRange.premium.min.toFixed(2)} - {stats.suggestedRange.premium.max.toFixed(2)}
                    </Badge>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={onBack}>
              Back
            </Button>
            <Button onClick={handleContinue} className="flex-1">
              Continue to Content Generation
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
