import { cache } from 'react';

export type FAQTag = 'account-management' | 'harvest' | 'record' | 'ai';

export type FAQRole = 'farmer' | 'doa-officer' | 'general';

export type FAQ = {
  id: number;
  question: string;
  answer: string;
  role: FAQRole;
  tag: FAQTag;
  _rawQuestion?: string;
};

export type GetFaqsParams = {
  locale: string;
  tag?: FAQTag;
  role?: FAQRole;
  limit?: number;
};

// Load FAQ JSON file for specific locale
async function loadFaqsFromFile(locale: string): Promise<FAQ[]> {
  try {
    const faqs = await import(
      `../app/(main)/egap/_libs/contents/faqs/${locale}.json`
    ).then((module) => module.default);
    return faqs;
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Failed to load FAQs:', error);
    }
    return [];
  }
}

// Filter FAQs by tag and role
function filterFaqs(faqs: FAQ[], tag?: FAQTag, role?: FAQRole): FAQ[] {
  return faqs.filter((faq) => {
    const matchesTag = !tag || faq.tag === tag;
    const matchesRole = !role || faq.role === role;
    return matchesTag && matchesRole;
  });
}

// Apply limit to FAQ array
function applyLimit(faqs: FAQ[], limit?: number): FAQ[] {
  return limit ? faqs.slice(0, limit) : faqs;
}

/**
 * Get FAQs with optional filtering and limiting
 * Cached per request to prevent redundant JSON imports
 */
export const getFaqs = cache(
  async ({ locale, tag, role, limit }: GetFaqsParams): Promise<FAQ[]> => {
    const allFaqs = await loadFaqsFromFile(locale);

    // Return all FAQs if no filters applied
    if (!tag && !role && !limit) {
      return allFaqs;
    }

    // Apply filters and limit
    const filteredFaqs = filterFaqs(allFaqs, tag, role);
    return applyLimit(filteredFaqs, limit);
  }
);
