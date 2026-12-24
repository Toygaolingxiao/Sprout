import type { CategoryId } from '@/types';

export const CATEGORIES: { id: CategoryId; label: string; icon: string; color: string }[] = [
  { id: 'procedure', label: '手続き', icon: 'FileText', color: '#14161A' },
  { id: 'shopping', label: '買い物', icon: 'ShoppingCart', color: '#7A4D00' },
  { id: 'health', label: '健康', icon: 'Heart', color: '#B42318' },
  { id: 'money', label: 'お金', icon: 'Wallet', color: '#0B5A30' },
  { id: 'other', label: 'その他', icon: 'MoreHorizontal', color: '#454B52' },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<
  CategoryId,
  (typeof CATEGORIES)[number]
>;
