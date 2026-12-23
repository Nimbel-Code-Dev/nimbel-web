import type { Locale } from "@/i18n/utils";

export type FaqItem = {
  question: string;
  answer: readonly string[];
};

const organization = { "@id": "https://www.nimbel.net/#organization" };

export function buildFaqPage(pageUrl: string, locale: Locale, items: readonly FaqItem[]) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    inLanguage: locale,
    about: organization,
    publisher: organization,
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer.join(" ") },
    })),
  };
}
