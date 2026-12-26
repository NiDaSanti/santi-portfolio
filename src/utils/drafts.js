// Drafts are displayed in local development only, not on the live site.
const showDrafts = process.env.NODE_ENV === 'development';

export const visible = items => items.filter(item => showDrafts || !item.draft);
