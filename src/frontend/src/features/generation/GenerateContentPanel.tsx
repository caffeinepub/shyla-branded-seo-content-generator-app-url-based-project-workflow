import { useState, useEffect } from 'react';
import type { ProjectDraft } from '../../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Sparkles, Save, Download, AlertCircle } from 'lucide-react';
import BrandVoiceSettingsForm from './BrandVoiceSettingsForm';
import GenerationResultsView from './GenerationResultsView';
import { generateContent } from './templates';
import { useUpdateProjectMeta, useSaveProjectContent, useFetchProjectMeta, useFetchProjectContent } from '../../hooks/useQueries';
import { toast } from 'sonner';
import { ProjectContent, ProjectStatus } from '../../backend';

interface GenerateContentPanelProps {
  project: ProjectDraft;
  onProjectUpdate: (project: ProjectDraft) => void;
  onExport: () => void;
  isAuthenticated: boolean;
}

export default function GenerateContentPanel({
  project,
  onProjectUpdate,
  onExport,
  isAuthenticated,
}: GenerateContentPanelProps) {
  const [schemaType, setSchemaType] = useState<'Product' | 'Service'>(
    project.isService ? 'Service' : 'Product'
  );
  const [brandVoice, setBrandVoice] = useState(
    project.brandVoice || {
      tone: 'professional and trustworthy',
      audience: 'online shoppers',
      prohibitedTerms: [],
    }
  );
  const [generatedContent, setGeneratedContent] = useState(project.generatedContent || null);
  const [isGenerating, setIsGenerating] = useState(false);

  const updateMeta = useUpdateProjectMeta();
  const saveContent = useSaveProjectContent();
  const { data: existingMeta } = useFetchProjectMeta(project.id);
  const { data: existingContent } = useFetchProjectContent(project.id);

  // Load existing content if available
  useEffect(() => {
    if (existingContent && !generatedContent) {
      setGeneratedContent(existingContent);
    }
  }, [existingContent]);

  const handleGenerate = () => {
    setIsGenerating(true);
    
    // Simulate generation delay for UX
    setTimeout(() => {
      const content = generateContent(project, schemaType);
      setGeneratedContent(content);
      
      const updatedProject = {
        ...project,
        brandVoice,
        generatedContent: content,
      };
      onProjectUpdate(updatedProject);
      
      setIsGenerating(false);
      toast.success('Content generated successfully!');
    }, 1500);
  };

  const handleSave = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to save your project');
      return;
    }

    if (!generatedContent) {
      toast.error('Please generate content first');
      return;
    }

    try {
      // Save project metadata
      await updateMeta.mutateAsync({
        id: project.id,
        title: project.title,
        isService: project.isService,
        status: ProjectStatus.active,
      });

      // Convert generated content to backend format
      const backendContent: ProjectContent = {
        seoTitleOptions: generatedContent.seoTitleOptions,
        metaDescriptions: generatedContent.metaDescriptions,
        h1Outline: generatedContent.h1Outline,
        h2Outline: generatedContent.h2Outline,
        inboundLinks: [],
        outboundLinks: [],
        valueProps: generatedContent.benefits,
        guarantees: ['30-day money-back guarantee', 'Quality assurance', 'Secure payment'],
        proofElements: ['Trusted by thousands', 'Years of experience', 'Verified reviews'],
        experiencePoints: generatedContent.features,
        pricingPackages: undefined,
        faqEntries: generatedContent.faqs.map((faq) => ({
          question: faq.question,
          answer: faq.answer,
        })),
        schemaBlock: generatedContent.schemaBlock,
        mainProductSchema: {
          category: schemaType,
          familySibling: project.title,
          features: generatedContent.features,
        },
        productVariants: [],
      };

      await saveContent.mutateAsync({
        projectId: project.id,
        content: backendContent,
      });

      toast.success('Project saved successfully!');
    } catch (error) {
      console.error('Failed to save project:', error);
      toast.error('Failed to save project. Please try again.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Settings Card */}
      <Card>
        <CardHeader>
          <CardTitle>Content Generation</CardTitle>
          <CardDescription>
            Configure settings and generate SEO-optimized content for your project
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Schema Type Toggle */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="space-y-0.5">
              <Label htmlFor="schema-type">Schema Type</Label>
              <p className="text-xs text-muted-foreground">
                Choose whether this is a Product or Service
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className={schemaType === 'Product' ? 'font-medium' : 'text-muted-foreground'}>
                Product
              </span>
              <Switch
                id="schema-type"
                checked={schemaType === 'Service'}
                onCheckedChange={(checked) => setSchemaType(checked ? 'Service' : 'Product')}
              />
              <span className={schemaType === 'Service' ? 'font-medium' : 'text-muted-foreground'}>
                Service
              </span>
            </div>
          </div>

          {/* Brand Voice Settings */}
          <BrandVoiceSettingsForm brandVoice={brandVoice} onBrandVoiceChange={setBrandVoice} />

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            size="lg"
            className="w-full gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Content...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                {generatedContent ? 'Regenerate Content' : 'Generate Content'}
              </>
            )}
          </Button>

          {/* Auth Warning */}
          {!isAuthenticated && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                You're in demo mode. Login to save your projects and access them later.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      {generatedContent && (
        <>
          <GenerationResultsView content={generatedContent} schemaType={schemaType} />

          {/* Action Buttons */}
          <div className="flex gap-3">
            {isAuthenticated && (
              <Button
                onClick={handleSave}
                disabled={updateMeta.isPending || saveContent.isPending}
                variant="outline"
                className="gap-2"
              >
                {updateMeta.isPending || saveContent.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Project
                  </>
                )}
              </Button>
            )}
            <Button onClick={onExport} className="flex-1 gap-2">
              <Download className="w-4 h-4" />
              Export Content
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
