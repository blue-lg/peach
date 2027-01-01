import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NumberField } from '@/components/base/number-field/number-field';
import { RangeSlider } from '@/components/base/slider/slider';
import { HintText } from '@/components/base/input/hint-text';
import type { SidebarHost, SidebarProps } from './sidebar-api';
import { t } from '../../i18n';

type Range = [number, number | null];
type End = 'min' | 'max';
const minutesOf = (seconds: unknown, fallback: number | null) =>
  seconds ? Number(seconds) / 60 : fallback;
const scaleFor = ([lo, hi]: Range) => Math.max(180, Math.ceil(Math.max(lo, hi ?? 0) / 60) * 60 + 60);
const MINUTES = { useGrouping: false, numberingSystem: 'latn', maximumFractionDigits: 4 } as const;

/** 一端的分钟数：Board 的 NumberField，小数分钟照收；失焦或回车提交，空着时下限当 0、上限当不限；
 *  Escape 放弃这次输入，框里回到当前值。上限填 0 不提交，标出错误。 */
function DurationNumber({ end, value, apply }: { end: End; value: number | null; apply(value: number | null): void }) {
  const [invalid, setInvalid] = useState(false);
  // Escape 时换一枚新的框读回当前值，焦点留在框里。
  const [restored, setRestored] = useState(0);
  useEffect(() => { setInvalid(false) }, [value]);
  const name = end === 'min' ? 'minimum' : 'maximum';
  return <div className="flex min-w-0 flex-col gap-1">
    {/* `data-input-size` 让玻璃面的输入框样式认得这枚外壳（同 TextField）。 */}
    <NumberField key={restored} autoFocus={restored > 0} size="small" hideSteppers data-input-size="small"
      id={`dur${end === 'min' ? 'Min' : 'Max'}Number`} label={t(`navigation:durationFilter.${name}Label`)}
      aria-label={t(`navigation:durationFilter.${name}`)} placeholder={t('navigation:durationFilter.noLimit')}
      minValue={0} formatOptions={MINUTES} isWheelDisabled isInvalid={invalid} value={value ?? NaN}
      onChange={next => {
        if (Number.isNaN(next)) { setInvalid(false); apply(end === 'min' ? 0 : null); return }
        if (end === 'max' && next === 0) { setInvalid(true); return }
        setInvalid(false);
        apply(next);
      }}
      onKeyDown={event => { if (event.key === 'Escape') { setInvalid(false); setRestored(count => count + 1) } }} />
    {invalid ? <HintText isInvalid role="alert">{t('navigation:durationFilter.invalid')}</HintText> : null}
  </div>;
}

/** Board 的双滑块按分钟调节，右端拉到头表示不限；数字框保留小数分钟，空上限表示不限。
 *  拖动时只跟着改两端读数，松手（键盘落键、读屏改值的 change）才提交。 */
export function Duration({ host, filters, commit: onCommit = host.setDuration }: {
  host: SidebarHost; filters: SidebarProps['filters']; commit?: SidebarHost['setDuration'];
}) {
  const source = `${filters.dur_min ?? ''}:${filters.dur_max ?? ''}`;
  const fromFilters = (): Range => [minutesOf(filters.dur_min, 0)!, minutesOf(filters.dur_max, null)];
  const [seen, setSeen] = useState(source);
  const [range, setRange] = useState<Range>(fromFilters);
  const [scaleMax, setScaleMax] = useState(() => scaleFor(range));
  if (seen !== source) {
    const next = fromFilters();
    setSeen(source);
    setRange(next);
    setScaleMax(scaleFor(next));
  }
  const [lo, hi] = range;
  const slider = useRef<HTMLDivElement>(null);
  const latest = useRef(range);
  latest.current = range;
  const move = (end: End, value: number | null): Range => {
    let [nextLo, nextHi]: Range = end === 'min' ? [value ?? 0, hi] : [lo, value];
    if (nextHi !== null && nextLo > nextHi) {
      if (end === 'min') nextHi = nextLo;
      else nextLo = nextHi;
    }
    const next: Range = [nextLo, nextHi];
    latest.current = next;
    setRange(next);
    return next;
  };
  /* 数字框的 onChange 发生在 React Aria 提交的半路：它随后还要按旧值改写框里的文字。宿主提交会同步
   * 重绘，抢在那一步之前把新值画进去，框里就留下旧数字，失焦时又把旧数字提交一遍。提交挪到这一轮之后。 */
  const applyNumber = (end: End, value: number | null) => {
    const next = move(end, value);
    setScaleMax(scaleFor(next));
    queueMicrotask(() => onCommit(...next));
  };
  const commitLatest = useRef(() => onCommit(...latest.current));
  commitLatest.current = () => onCommit(...latest.current);
  /* React Aria 在拖动和方向键松手时报 `onChangeEnd`；读屏直接改隐藏的 range 时只发原生 change，一样当作松手。 */
  useEffect(() => {
    const inputs = [...slider.current?.querySelectorAll('input[type="range"]') ?? []];
    const commit = () => commitLatest.current();
    inputs.forEach(input => input.addEventListener('change', commit));
    return () => inputs.forEach(input => input.removeEventListener('change', commit));
  }, []);
  // 上端读给读屏的是「不限」或「N 分钟」，React Aria 只会按数字读。
  const upperText = hi === null ? t('navigation:durationFilter.noLimit') : t('navigation:durationFilter.minutes', { count: hi });
  useLayoutEffect(() => {
    slider.current?.querySelectorAll('input[type="range"]')[1]?.setAttribute('aria-valuetext', upperText);
  }, [upperText, scaleMax]);

  return <div data-sidebar-duration="">
    <div className="peach-react" data-glass-filter-fields="" data-sidebar-duration-numbers="">
      <DurationNumber end="min" value={lo} apply={value => applyNumber('min', value)} />
      <DurationNumber end="max" value={hi} apply={value => applyNumber('max', value)} />
    </div>
    <div ref={slider} className="peach-react" data-sidebar-range="" id="durationRange">
      <RangeSlider aria-label={t('navigation:durationFilter.range')} showTooltip={false}
        thumbLabels={[t('navigation:durationFilter.minimum'), t('navigation:durationFilter.maximum')]}
        minValue={0} maxValue={scaleMax} step={1} value={[Math.min(lo, scaleMax), hi ?? scaleMax]}
        onChange={([nextLo, nextHi]) => {
          if (nextLo !== Math.min(lo, scaleMax)) move('min', nextLo);
          else if (nextHi !== (hi ?? scaleMax)) move('max', nextHi >= scaleMax ? null : Math.max(1 / 60, nextHi));
        }}
        onChangeEnd={() => commitLatest.current()} />
    </div>
  </div>;
}
