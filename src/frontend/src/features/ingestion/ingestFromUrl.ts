export interface IngestionResult {
  success: boolean;
  data?: {
    title?: string;
    headings?: string[];
    text?: string;
  };
  error?: string;
}

export async function ingestFromUrl(url: string): Promise<IngestionResult> {
  try {
    const response = await fetch(url, {
      method: 'GET',
      mode: 'cors',
    });

    if (!response.ok) {
      return {
        success: false,
        error: `HTTP ${response.status}: ${response.statusText}`,
      };
    }

    const html = await response.text();
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    // Extract title
    const title = doc.querySelector('title')?.textContent?.trim() || '';

    // Extract headings
    const headings: string[] = [];
    doc.querySelectorAll('h1, h2, h3').forEach((heading) => {
      const text = heading.textContent?.trim();
      if (text) headings.push(text);
    });

    // Extract main text content (simple heuristic)
    const mainContent = doc.querySelector('main, article, [role="main"]');
    const textContent = mainContent?.textContent || doc.body.textContent || '';
    const text = textContent.replace(/\s+/g, ' ').trim().substring(0, 5000);

    return {
      success: true,
      data: {
        title,
        headings: headings.slice(0, 10),
        text,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch URL',
    };
  }
}
