import type { CategoryId } from '@/types';

export const CATEGORIES: { id: CategoryId; label: string; icon: string; color: string }[] = [
  { id: 'procedure', label: '手続き', icon: 'FileText', color: '#3A2A20' },
  { id: 'shopping', label: '買い物', icon: 'ShoppingCart', color: '#8A5A00' },
  { id: 'health', label: '健康', icon: 'Heart', color: '#C23B22' },
  { id: 'money', label: 'お金', icon: 'Wallet', color: '#176B2E' },
  { id: 'other', label: 'その他', icon: 'MoreHorizontal', color: '#6B4E9E' },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<
  CategoryId,
  (typeof CATEGORIES)[number]
>;
