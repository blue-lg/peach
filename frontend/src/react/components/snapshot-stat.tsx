import type { CSSProperties, ReactNode } from 'react';
import { StatCards, type StatTone } from '@/components/application/dashboard/stat-cards';
import type { Glyph } from './sprite-glyph';

/** 按卡片在一排里的位次取色；数据管理那排有五张，第五张取天蓝，不和第一张撞色。 */
const tones: StatTone[] = ['blue', 'purple', 'emerald', 'orange', 'sky'];

/** 大数大约占几个字宽（em），往宽里估：中日韩全角算 1.05，空格与千分位逗号 0.3，数字与西文 0.66。
 *  样式按卡宽除以它收字号，七位数加单位挤进窄卡时整串缩小，不折行也不越出卡（`../styles.css`）。 */
function figureEm(figure: string): number {
  let em = 0;
  for (const char of figure) em += /[　-鿿가-힯＀-￯]/.test(char) ? 1.05 : char === ' ' || char === ',' ? 0.3 : 0.66;
  return Math.max(em, 1);
}

/** 管理区唯一的读数卡：口味、统计、数据管理共用。底部说明条写数据来源和范围，没有就收起。
 *  不挂 StatCards 的 (i) 提示：说明都写在卡底，一排里零星几张带图标反而像缺了别的。
 *  当页签或入口时由宿主包一层（`statHostClass`），这里不带交互。 */
export function SnapshotStat({ label, icon, figure, meta = '', accent = 0, children }: {
  label: string; icon: Glyph; figure: string; meta?: string; accent?: number; children?: ReactNode;
}) {
  return <div data-snapshot-stat="" data-has-caption={Boolean(meta) || undefined}
    style={{ '--figure-em': figureEm(figure) } as CSSProperties}>
    <StatCards variant="footer" columns={1} className="inline-grid h-full min-w-0"
      stats={[{ icon, label, value: figure, caption: meta, tone: tones[accent % tones.length], delta: '', deltaColor: 'neutral' }]} />
    {children}
  </div>;
}
