import { makeOgImage, OG_SIZE } from '@/lib/og';

export const alt = 'Sprout チェックリスト';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return makeOgImage('妊活・妊娠・産後・育児チェックリスト', '132項目・登録不要でそのままチェック');
}
