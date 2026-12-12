import { AuditMappingRow, ConsularServiceItem, DispatchItem, SearchDocument } from '../types/embassy';

export function searchEmbassyContent(
  corpus: SearchDocument[],
  rawQuery: string,
  limit = 12
): SearchDocument[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return corpus.slice(0, limit);
  }

  const terms = query.split(/\s+/).filter(Boolean);

  const scored = corpus
    .map((doc) => {
      const titleLower = doc.title.toLowerCase();
      const categoryLower = doc.category.toLowerCase();
      const snippetLower = doc.snippet.toLowerCase();
      const keywordsLower = doc.keywords.toLowerCase();

      let score = 0;
      for (const term of terms) {
        let termMatched = false;
        if (titleLower.includes(term)) {
          score += 10;
          termMatched = true;
        }
        if (categoryLower.includes(term)) {
          score += 5;
          termMatched = true;
        }
        if (snippetLower.includes(term)) {
          score += 4;
          termMatched = true;
        }
        if (keywordsLower.includes(term)) {
          score += 2;
          termMatched = true;
        }
        if (!termMatched) {
          return { doc, score: 0 };
        }
      }

      if (titleLower.startsWith(query)) {
        score += 8;
      }

      return { doc, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title));

  return scored.slice(0, limit).map((entry) => entry.doc);
}

export function filterConsularServices(
  services: ConsularServiceItem[],
  category: 'all' | ConsularServiceItem['category']
): ConsularServiceItem[] {
  if (category === 'all') {
    return services;
  }
  return services.filter((service) => service.category === category);
}

export function filterDispatches(
  dispatches: DispatchItem[],
  category: 'All' | DispatchItem['category']
): DispatchItem[] {
  if (category === 'All') {
    return dispatches;
  }
  return dispatches.filter((item) => item.category === category);
}

export function summarizeAuditStatus(rows: AuditMappingRow[]): {
  total: number;
  migrated: number;
  linkedExternally: number;
  flaggedForReview: number;
  unreachableLive: number;
} {
  return rows.reduce(
    (acc, row) => {
      acc.total += 1;
      if (row.migrationStatus === 'Migrated') acc.migrated += 1;
      if (row.migrationStatus === 'Linked Externally') acc.linkedExternally += 1;
      if (row.migrationStatus === 'Flagged for Review') acc.flaggedForReview += 1;
      if (row.migrationStatus === 'Unreachable Live Page') acc.unreachableLive += 1;
      return acc;
    },
    { total: 0, migrated: 0, linkedExternally: 0, flaggedForReview: 0, unreachableLive: 0 }
  );
}
