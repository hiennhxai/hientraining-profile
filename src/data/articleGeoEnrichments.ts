import { articleGeoPart1, type ArticleGeoEnrichment } from './articleGeoEnrichmentsPart1';
import { articleGeoPart2 } from './articleGeoEnrichmentsPart2';

export type { ArticleGeoEnrichment };

export const articleGeoEnrichments: Record<string, ArticleGeoEnrichment> = {
  ...articleGeoPart1,
  ...articleGeoPart2,
};

export function getArticleGeoData(slug?: string | null): ArticleGeoEnrichment | undefined {
  if (!slug) return undefined;
  return articleGeoEnrichments[slug];
}
