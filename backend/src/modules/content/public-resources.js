/**
 * Handbook content served to everyone: articles from the database plus the ones kept with the code.
 * See prisma/data/PUBLIC_RESOURCES.md for source and access notes.
 * No third-party vocabulary dataset, video, recording or transcript is rehosted.
 */
import { PUBLIC_KNOWLEDGE_ARTICLES, PUBLIC_RESOURCES } from './public-articles.js';

export { PUBLIC_KNOWLEDGE_ARTICLES, PUBLIC_RESOURCES };

/** Add reading guides without reseeding or replacing administrator-authored articles. Drafts stay hidden. */
export function publicHandbook(content) {
    const existing = content.HANDBOOK ?? [];
    const ids = new Set(existing.map((article) => article.id));
    return {
        articles: [...existing, ...PUBLIC_KNOWLEDGE_ARTICLES.filter((article) => !ids.has(article.id))].filter((article) => !article.draft),
        vocabulary: content.VOCABULARY,
        sentences: content.SENTENCES,
        resources: PUBLIC_RESOURCES,
    };
}
