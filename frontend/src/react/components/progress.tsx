import { Meter } from '@/components/base/meter/meter';
import { ProgressBar } from '@/components/base/progress/progress';
import { cx } from '@/utils/cx';

/** 画布宽度：填充和刻度都换算成这么多份。 */
const SCALE = 100;
/** 一道刻度的宽度，按 `SCALE` 计。 */
const STOP_WIDTH = 0.4;

/** `tinted`：放在提示条那种灰底上时，轨道用文字色叠一层浅色，比底色略深（暗色下略亮），不和底色融成一片。
 *  没有刻度时画 BoardUI ProgressBar，填充按位移过渡，任务计数一格一格地走；只换轨道底色。
 *
 * `meter`：画的是已知范围里的一个量（空间使用率、覆盖率、占比），不是在往完成走的任务。读屏把
 * `progressbar` 念成「进行中」，所以这类读数改用 `meter`；画法不变（同 BoardUI Meter）。 */
export function Progress({ label, value, max = 100, stops = [], tinted = false, meter = false }: {
  label: string; value: number; max?: number; stops?: number[]; tinted?: boolean; meter?: boolean;
}) {
  const total = max > 0 ? max : 1;
  const clamp = (at: number) => Math.min(Math.max(Number.isFinite(at) ? at : 0, 0), total);
  if (!stops.length) {
    const Track = meter ? Meter : ProgressBar;
    /* 没有标签行时轨道是唯一的子节点：灰底上把它换成文字色的浅层。 */
    return <Track aria-label={label} value={clamp(value)} maxValue={total} showValueLabel={false}
      className={cx('w-full', tinted && '*:bg-text-primary/10')} />;
  }
  const share = (at: number) => (clamp(at) / total) * SCALE;
  /* 读屏值同画面一样夹在 [0, max]：超额完成读成「150 / 100」会被当成算错。 */
  return (
    <svg role={meter ? 'meter' : 'progressbar'} aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={clamp(value)}
      viewBox={`0 0 ${SCALE} 1`} preserveAspectRatio="none" className="h-1.5 w-full overflow-hidden rounded-full">
      <rect width={SCALE} height={1} className={tinted ? 'fill-text-primary/10' : 'fill-background-tertiary-default'} />
      <rect width={share(value)} height={1} className="fill-border-focus-ring" />
      {stops.map((stop) => <rect key={stop} x={share(stop)} width={STOP_WIDTH} height={1} className="fill-background-secondary-default" />)}
    </svg>
  );
}
