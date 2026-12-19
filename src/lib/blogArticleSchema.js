/**
 * Structured data for the research guides under `/blog/<slug>`.
 *
 * Lives in `lib/` rather than inline in the route so it can be imported and
 * asserted against the rendered page — the one check that actually matters here
 * is that `FAQPage.mainEntity` has exactly as many entries as the FAQ accordion
 * has items, and that every `speakable` selector resolves to a rendered id.
 *
 * Deliberately hand-built rather than reusing `pageStructuredData`: that helper
 * attaches a `FAQPage` synthesised from `candidateFaqItems`, which invents
 * generic questions ("What does this … guide cover?") for pages that have none.
 * Everything emitted here mirrors content that is actually on the page.
 */

import { absoluteUrl } from "./seo";
import { site } from "@/config/site";
import { countArticleWords } from "@/data/blog-articles";
import { getResearchBlogImage } from "./blog";

/** Rough reading speed used for `timeRequired`, in words per minute. */
const WORDS_PER_MINUTE = 220;

export function articleStructuredData(post, article) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  const cover = getResearchBlogImage(post.slug, post.category);
  const published = post.publishedAt || post.date || post.updated || null;
  const reviewed = post.updated || post.meta?.lastModified || post.publishedAt || post.date || null;
  const articleTitle = post.articleTitle || post.title;
  const wordCount = countArticleWords(article);
  const nodes = [
    {
      "@context": "https://schema.org",
      "@type": post.schemaType || (post.authorUrl || post.authorType === "Person" ? "BlogPosting" : "Article"),
      "@id": `${url}#article`,
      headline: articleTitle,
      description: post.description,
      image: [absoluteUrl(cover.src)],
      keywords: post.keywords,
      inLanguage: "en-CA",
      ...(published ? { datePublished: published } : {}),
      ...(reviewed ? { dateModified: reviewed } : {}),
      author: post.authorUrl || post.authorType === "Person"
        ? { "@type": "Person", name: post.author, ...(post.authorUrl ? { url: post.authorUrl } : {}) }
        : { "@id": `${site.url}#organization` },
      ...(post.reviewer ? {
        reviewedBy: {
          "@id": `${site.url}#${site.rcic.consultant.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
        },
      } : {}),
      publisher: { "@id": `${site.url}#organization` },
      mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage` },
      citation: post.source,
      articleSection: post.category,
      isAccessibleForFree: true,
      ...(wordCount > 0 && {
        wordCount,
        timeRequired: `PT${Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE))}M`,
        // Point an answer engine at the summary and takeaways rather than making
        // it guess which paragraph on the page is the answer.
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#quick-answer", "#key-takeaways"],
        },
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: articleTitle, item: url },
      ],
    },
  ];

  if (article?.faqs?.length) {
    nodes.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: article.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }

  if (article?.howTo?.steps?.length) {
    nodes.push({
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": `${url}#how-to`,
      name: article.howTo.name || articleTitle,
      description: article.howTo.description || post.description,
      inLanguage: "en-CA",
      step: article.howTo.steps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.name,
        text: step.text,
        ...(step.url ? { url: `${url}#${step.url}` } : {}),
      })),
    });
  }

  if (article?.glossary?.length) {
    nodes.push({
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      "@id": `${url}#glossary`,
      name: `${post.title} — key terms`,
      hasDefinedTerm: article.glossary.map((entry) => ({
        "@type": "DefinedTerm",
        name: entry.term,
        description: entry.definition,
        inDefinedTermSet: `${url}#glossary`,
      })),
    });
  }

  if (article) {
    nodes.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: articleTitle,
      inLanguage: "en-CA",
      isPartOf: { "@id": `${site.url}#website` },
      about: { "@id": `${url}#article` },
      ...(article.sources?.length && { significantLink: article.sources.map((source) => source.url) }),
    });
  }

  return nodes;
}

export default articleStructuredData;
