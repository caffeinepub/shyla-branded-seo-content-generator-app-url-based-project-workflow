import type { ProjectDraft } from '../../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, FileText, Info } from 'lucide-react';
import CopyBlock from './CopyBlock';
import { formatAsHTML, formatAsMarkdown, formatAsPlainText } from './formatters';

interface ExportPackageViewProps {
  project: ProjectDraft;
  onBack: () => void;
}

export default function ExportPackageView({ project, onBack }: ExportPackageViewProps) {
  const content = project.generatedContent;

  if (!content) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">No content generated yet</p>
          <Button onClick={onBack} className="mt-4">
            Go Back
          </Button>
        </CardContent>
      </Card>
    );
  }

  const htmlContent = formatAsHTML(content);
  const markdownContent = formatAsMarkdown(content);
  const plainTextContent = formatAsPlainText(content);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" size="sm" onClick={onBack} className="gap-2">
        <ArrowLeft className="w-4 h-4" />
        Back to Generation
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Export Package</CardTitle>
          <CardDescription>
            Copy the content in your preferred format and paste into Digify
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Instructions */}
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>How to use with Digify:</strong> Copy the sections below and paste them into the corresponding fields in your Digify site builder. Use the Page Title for your page title, Meta Description for SEO settings, and Main Content for the page body.
            </AlertDescription>
          </Alert>

          {/* Format Tabs */}
          <Tabs defaultValue="html" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="html">HTML</TabsTrigger>
              <TabsTrigger value="markdown">Markdown</TabsTrigger>
              <TabsTrigger value="text">Plain Text</TabsTrigger>
            </TabsList>

            <TabsContent value="html" className="space-y-4 mt-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Page Title
                  </h3>
                  <CopyBlock content={content.seoTitleOptions[0]} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Meta Description
                  </h3>
                  <CopyBlock content={content.metaDescriptions[0]} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Main Content (HTML)
                  </h3>
                  <CopyBlock content={htmlContent} language="html" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    JSON-LD Schema (Add to page head)
                  </h3>
                  <CopyBlock content={content.schemaBlock} language="json" />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="markdown" className="space-y-4 mt-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold mb-2">Page Title</h3>
                  <CopyBlock content={content.seoTitleOptions[0]} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2">Meta Description</h3>
                  <CopyBlock content={content.metaDescriptions[0]} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2">Main Content (Markdown)</h3>
                  <CopyBlock content={markdownContent} />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="text" className="space-y-4 mt-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold mb-2">Page Title</h3>
                  <CopyBlock content={content.seoTitleOptions[0]} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2">Meta Description</h3>
                  <CopyBlock content={content.metaDescriptions[0]} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2">Main Content (Plain Text)</h3>
                  <CopyBlock content={plainTextContent} />
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
