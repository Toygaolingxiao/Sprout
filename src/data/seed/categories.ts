import type { CategoryId } from '@/types';

export const CATEGORIES: { id: CategoryId; label: string; icon: string; color: string }[] = [
  { id: 'procedure', label: '手続き', icon: 'FileText', color: '#5b7a99' },
  { id: 'shopping', label: '買い物', icon: 'ShoppingCart', color: '#b97e2c' },
  { id: 'health', label: '健康', icon: 'Heart', color: '#c25e4e' },
  { id: 'money', label: 'お金', icon: 'Wallet', color: '#2f7d5b' },
  { id: 'other', label: 'その他', icon: 'MoreHorizontal', color: '#8a8f7a' },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<
  CategoryId,
  (typeof CATEGORIES)[number]
>;
