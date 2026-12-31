import { CHECKLIST_TEMPLATES } from '@/data/seed/templates';

/**
 * Total checklist items, derived from the seed data so copy never goes
 * stale when items are added (181 → 201 in the husband batch). Server-side
 * only: templates.ts is pure data, but keep it out of client bundles.
 */
export const TOTAL_ITEMS = CHECKLIST_TEMPLATES.length;
