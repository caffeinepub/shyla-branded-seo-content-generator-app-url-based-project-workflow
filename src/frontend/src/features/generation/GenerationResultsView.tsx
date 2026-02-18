import type { GeneratedContent } from './templates';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import CopyBlock from '../export/CopyBlock';

interface GenerationResultsViewProps {
  content: GeneratedContent;
  schemaType: 'Product' | 'Service';
}

export default function GenerationResultsView({ content, schemaType }: GenerationResultsViewProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Generated Content</CardTitle>
          <Badge variant="secondary">{schemaType}</Badge>
        </div>
        <CardDescription>
          Review and copy the generated SEO-optimized content sections
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" defaultValue={['titles', 'meta', 'description']} className="w-full">
          <AccordionItem value="titles">
            <AccordionTrigger>SEO Title Options ({content.seoTitleOptions.length})</AccordionTrigger>
            <AccordionContent className="space-y-3">
              {content.seoTitleOptions.map((title, idx) => (
                <CopyBlock key={idx} content={title} label={`Option ${idx + 1}`} />
              ))}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="meta">
            <AccordionTrigger>Meta Descriptions ({content.metaDescriptions.length})</AccordionTrigger>
            <AccordionContent className="space-y-3">
              {content.metaDescriptions.map((desc, idx) => (
                <CopyBlock key={idx} content={desc} label={`Option ${idx + 1}`} />
              ))}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="h1">
            <AccordionTrigger>H1 Heading Options ({content.h1Outline.length})</AccordionTrigger>
            <AccordionContent className="space-y-3">
              {content.h1Outline.map((h1, idx) => (
                <CopyBlock key={idx} content={h1} label={`Option ${idx + 1}`} />
              ))}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="h2">
            <AccordionTrigger>H2 Outline ({content.h2Outline.length})</AccordionTrigger>
            <AccordionContent className="space-y-3">
              {content.h2Outline.map((h2, idx) => (
                <div key={idx} className="text-sm p-2 bg-muted/30 rounded">
                  {idx + 1}. {h2}
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="description">
            <AccordionTrigger>Main Description</AccordionTrigger>
            <AccordionContent>
              <CopyBlock content={content.description} />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="features">
            <AccordionTrigger>Features ({content.features.length})</AccordionTrigger>
            <AccordionContent>
              <CopyBlock content={content.features.map((f, i) => `${i + 1}. ${f}`).join('\n')} />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="benefits">
            <AccordionTrigger>Benefits ({content.benefits.length})</AccordionTrigger>
            <AccordionContent>
              <CopyBlock content={content.benefits.map((b, i) => `${i + 1}. ${b}`).join('\n')} />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="faqs">
            <AccordionTrigger>FAQs ({content.faqs.length})</AccordionTrigger>
            <AccordionContent className="space-y-4">
              {content.faqs.map((faq, idx) => (
                <div key={idx} className="space-y-2">
                  <p className="font-medium text-sm">Q: {faq.question}</p>
                  <p className="text-sm text-muted-foreground">A: {faq.answer}</p>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="schema">
            <AccordionTrigger>JSON-LD Schema</AccordionTrigger>
            <AccordionContent>
              <CopyBlock content={content.schemaBlock} language="json" />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
