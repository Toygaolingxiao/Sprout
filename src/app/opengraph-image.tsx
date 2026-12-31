import { makeOgImage, OG_SIZE } from '@/lib/og';
import { TOTAL_ITEMS } from '@/lib/total-items';

export const alt = 'Sprout - 妊活・妊娠・産後・育児のチェックリスト';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return makeOgImage('妊活・妊娠・産後・育児のチェックリスト', `${TOTAL_ITEMS}項目をステージ別・妊娠月数別に公開`);
}
