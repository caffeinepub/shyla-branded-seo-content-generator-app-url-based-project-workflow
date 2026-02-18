import type { ProjectDraft } from '../../App';
import { calculateCompetitorStats, getPositioningNote } from '../competitors/competitorPricing';

export interface GeneratedContent {
  seoTitleOptions: string[];
  metaDescriptions: string[];
  h1Outline: string[];
  h2Outline: string[];
  description: string;
  features: string[];
  benefits: string[];
  faqs: Array<{ question: string; answer: string }>;
  schemaBlock: string;
}

export function generateContent(project: ProjectDraft, schemaType: 'Product' | 'Service'): GeneratedContent {
  const brandVoice = project.brandVoice || {
    tone: 'professional',
    audience: 'general',
    prohibitedTerms: [],
  };

  const title = project.extractedContent?.title || project.title || 'Product';
  const competitorStats = project.competitors ? calculateCompetitorStats(project.competitors) : null;
  const avgPrice = competitorStats?.avg || 0;
  const positioning = competitorStats ? getPositioningNote(avgPrice, competitorStats) : 'competitive';

  // SEO Title Options
  const seoTitleOptions = [
    `${title} - Premium Quality at Shyla`,
    `Buy ${title} Online | Shyla Official Store`,
    `${title} - Best Prices & Fast Delivery | Shyla`,
    `Shop ${title} - Trusted by Thousands | Shyla`,
  ];

  // Meta Descriptions
  const metaDescriptions = [
    `Discover ${title} at Shyla. ${positioning}. Shop now with confidence - fast shipping, quality guarantee, and excellent customer service.`,
    `Looking for ${title}? Shyla offers premium quality with ${positioning}. Browse our collection and enjoy hassle-free shopping today.`,
    `Get the best ${title} at Shyla. Competitive prices, authentic products, and trusted service. Order now and experience the difference.`,
  ];

  // H1 Outline
  const h1Outline = [
    `${title} - Your Trusted Choice at Shyla`,
    `Premium ${title} Collection`,
    `Shop ${title} with Confidence`,
  ];

  // H2 Outline
  const h2Outline = [
    'Why Choose Shyla?',
    'Product Features & Benefits',
    'Customer Reviews & Testimonials',
    'Pricing & Packages',
    'Frequently Asked Questions',
    'How to Order',
  ];

  // Description
  const description = `Welcome to Shyla, your trusted destination for ${title}. We understand that choosing the right ${schemaType.toLowerCase()} is important, which is why we offer ${positioning}. Our commitment to quality and customer satisfaction sets us apart. With years of experience and thousands of satisfied customers, Shyla is your reliable partner for all your needs.`;

  // Features
  const features = [
    'Premium quality materials and craftsmanship',
    'Competitive pricing with transparent costs',
    'Fast and reliable delivery service',
    'Secure payment options',
    'Responsive customer support team',
    'Easy returns and exchange policy',
  ];

  // Benefits
  const benefits = [
    'Save time with our streamlined ordering process',
    'Peace of mind with our quality guarantee',
    'Access to exclusive deals and promotions',
    'Expert guidance from our knowledgeable team',
    'Hassle-free shopping experience',
  ];

  // FAQs
  const faqs = [
    {
      question: `What makes Shyla's ${title} different?`,
      answer: `At Shyla, we focus on quality, reliability, and customer satisfaction. Our ${title} is carefully selected to meet the highest standards, and we offer ${positioning} to ensure you get the best value.`,
    },
    {
      question: 'How long does delivery take?',
      answer: 'We offer fast delivery with most orders arriving within 3-5 business days. Express shipping options are also available for urgent orders.',
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a hassle-free 30-day return policy. If you\'re not completely satisfied with your purchase, you can return it for a full refund or exchange.',
    },
    {
      question: 'Is my payment information secure?',
      answer: 'Absolutely. We use industry-standard encryption and secure payment gateways to protect your information. Your privacy and security are our top priorities.',
    },
    {
      question: 'Do you offer customer support?',
      answer: 'Yes! Our dedicated customer support team is available to assist you with any questions or concerns. Contact us via email, phone, or live chat.',
    },
  ];

  // Schema Block
  const schemaBlock = generateSchemaBlock(project, schemaType, avgPrice);

  return {
    seoTitleOptions,
    metaDescriptions,
    h1Outline,
    h2Outline,
    description,
    features,
    benefits,
    faqs,
    schemaBlock,
  };
}

function generateSchemaBlock(project: ProjectDraft, schemaType: 'Product' | 'Service', price: number): string {
  const title = project.extractedContent?.title || project.title || 'Product';
  const description = project.notes || `Premium ${title} available at Shyla`;

  if (schemaType === 'Product') {
    return JSON.stringify(
      {
        '@context': 'https://schema.org/',
        '@type': 'Product',
        name: title,
        description: description,
        brand: {
          '@type': 'Brand',
          name: 'Shyla',
        },
        offers: {
          '@type': 'Offer',
          price: price > 0 ? price.toFixed(2) : '0.00',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          seller: {
            '@type': 'Organization',
            name: 'Shyla',
          },
        },
      },
      null,
      2
    );
  } else {
    return JSON.stringify(
      {
        '@context': 'https://schema.org/',
        '@type': 'Service',
        name: title,
        description: description,
        provider: {
          '@type': 'Organization',
          name: 'Shyla',
        },
        offers: {
          '@type': 'Offer',
          price: price > 0 ? price.toFixed(2) : '0.00',
          priceCurrency: 'USD',
        },
      },
      null,
      2
    );
  }
}

export function applyBrandVoiceFilter(text: string, prohibitedTerms: string[]): string {
  let filtered = text;
  prohibitedTerms.forEach((term) => {
    const regex = new RegExp(`\\b${term}\\b`, 'gi');
    filtered = filtered.replace(regex, '[redacted]');
  });
  return filtered;
}
