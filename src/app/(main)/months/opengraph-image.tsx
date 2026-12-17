import { makeOgImage, OG_SIZE } from '@/lib/og';

export const alt = 'Sprout チェックリスト';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return makeOgImage('妊娠月数別ガイド', '妊娠1〜10ヶ月・産後1ヶ月、今やることがわかる');
}
