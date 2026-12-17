import { makeOgImage, OG_SIZE } from '@/lib/og';

export const alt = 'Sprout チェックリスト';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return makeOgImage('チェックリスト一覧', '妊活から育児まで132項目・登録不要');
}
