import type { GeneratedContent } from '../generation/templates';

export function formatAsHTML(content: GeneratedContent): string {
  let html = '';

  // Title
  html += `<h1>${content.h1Outline[0]}</h1>\n\n`;

  // Description
  html += `<p>${content.description}</p>\n\n`;

  // Features
  html += `<h2>Features</h2>\n<ul>\n`;
  content.features.forEach((feature) => {
    html += `  <li>${feature}</li>\n`;
  });
  html += `</ul>\n\n`;

  // Benefits
  html += `<h2>Benefits</h2>\n<ul>\n`;
  content.benefits.forEach((benefit) => {
    html += `  <li>${benefit}</li>\n`;
  });
  html += `</ul>\n\n`;

  // FAQs
  html += `<h2>Frequently Asked Questions</h2>\n`;
  content.faqs.forEach((faq) => {
    html += `<h3>${faq.question}</h3>\n`;
    html += `<p>${faq.answer}</p>\n\n`;
  });

  // Schema
  html += `<script type="application/ld+json">\n${content.schemaBlock}\n</script>\n`;

  return html;
}

export function formatAsMarkdown(content: GeneratedContent): string {
  let md = '';

  // Title
  md += `# ${content.h1Outline[0]}\n\n`;

  // Description
  md += `${content.description}\n\n`;

  // Features
  md += `## Features\n\n`;
  content.features.forEach((feature) => {
    md += `- ${feature}\n`;
  });
  md += `\n`;

  // Benefits
  md += `## Benefits\n\n`;
  content.benefits.forEach((benefit) => {
    md += `- ${benefit}\n`;
  });
  md += `\n`;

  // FAQs
  md += `## Frequently Asked Questions\n\n`;
  content.faqs.forEach((faq) => {
    md += `### ${faq.question}\n\n`;
    md += `${faq.answer}\n\n`;
  });

  return md;
}

export function formatAsPlainText(content: GeneratedContent): string {
  let text = '';

  // Title
  text += `${content.h1Outline[0]}\n${'='.repeat(content.h1Outline[0].length)}\n\n`;

  // Description
  text += `${content.description}\n\n`;

  // Features
  text += `FEATURES:\n`;
  content.features.forEach((feature, idx) => {
    text += `${idx + 1}. ${feature}\n`;
  });
  text += `\n`;

  // Benefits
  text += `BENEFITS:\n`;
  content.benefits.forEach((benefit, idx) => {
    text += `${idx + 1}. ${benefit}\n`;
  });
  text += `\n`;

  // FAQs
  text += `FREQUENTLY ASKED QUESTIONS:\n\n`;
  content.faqs.forEach((faq, idx) => {
    text += `Q${idx + 1}: ${faq.question}\n`;
    text += `A${idx + 1}: ${faq.answer}\n\n`;
  });

  return text;
}
