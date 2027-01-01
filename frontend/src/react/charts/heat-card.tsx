import { cx } from '@/utils/cx';
/* 热力图：统计页的播放时间与口味页的浏览时间共用。
 *
 * Recharts 没有热力图，EvilCharts 的 Recharts 分支也没有，所以格子仍是自绘的 SVG：一格一个
 * `rect`，浓度是 `fill-opacity`，几何全写成属性。外观对齐同页的 EvilCharts 图：颜色只取
 * `chart-*`，指到一格时其余格子淡下去，浮层与柱状、径向图共用 `./chart-tip.tsx` 那一块面；
 * 页头读数也跟着换，键盘聚焦一格时读的是它。取舍见 ADR-0076。
 *
 * 结构借 BoardUI Heatmap 与 Contributions 的公开页面（Pro 源码未取得，见
 * `docs/reference-snapshots/boardui-registry-measured.md`）：两条轴都有名字，指到一格时
 * 同行同列留亮、两条轴上对应的名字加粗；每日那张按周排成列，一行是同一个星期几。
 *
 * 一张图只占一个 Tab 停靠点（漫游焦点，同 EvilCharts 日历热力图 `4c2dd7c9`）：星期 × 小时有
 * 168 格，一格一个停靠点要按上百次 Tab 才走得出这张卡。进卡之后用方向键与 Home/End 挪。 */
import { useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';

import { type CountUnit } from './bar-card';
import { CHART_CARD, ChartEmpty, ChartHead } from './chart-card';
import { TIP_SURFACE, TIP_SWATCH, TipRow } from './chart-tip';
import { dayCalendar, hourGrid, WEEKDAYS, type ActivityCounts, type HeatCell } from './heat';
import { interfaceLanguage, t } from '../../i18n';

/** 两种格子的边长与步距：星期 × 小时 24 列挤在一行里，格子小；每日那张只有十几列，格子大一档，
 *  两张图并排时字号相近（画布按 viewBox 缩放，字跟着格子一起缩）。 */
const GRID = {
  dense: { size: 14, step: 17 },
  roomy: { size: 24, step: 28 },
} as const;
type GridSize = keyof typeof GRID;

/** 坐标轴占掉的左边与顶上：左边一列星期，顶上一行钟点或月份。 */
const AXIS_LEFT = 30;
const AXIS_TOP = 18;

/** 一格在第几行第几列。 */
export interface HeatSpot { row: number; col: number }

/** 坐标轴拿到的几何：轴文字与格子对齐靠它。 */
export interface HeatGeometry { left: number; top: number; size: number; step: number }

/** 格子与浮层色点的颜色。类名写成整串，Tailwind 扫得到。 */
const TONES = {
  4: { fill: 'fill-chart-4', dot: 'bg-chart-4' },
  5: { fill: 'fill-chart-5', dot: 'bg-chart-5' },
} as const;
export type HeatTone = keyof typeof TONES;

/** 浮层靠哪一边对齐指到的那一格：两侧各留一成宽，靠边的格子浮层往里放，不被卡片切掉。 */
const ANCHOR = {
  start: 'translate-x-0',
  center: '-translate-x-1/2',
  end: '-translate-x-full',
} as const;

function HeatTooltip(
  { cell, series, tone, left, top, anchor }:
  { cell: HeatCell; series: string; tone: HeatTone; left: number; top: number; anchor: keyof typeof ANCHOR },
) {
  return (
    <div aria-hidden
      // oxlint-disable-next-line shadcn/no-inline-styles -- 浮层跟着指到的那一格走，位置是运行期算出的百分比
      style={{ left: `${left}%`, top: `${top}%` }}
      className={cx('pointer-events-none absolute z-10 -mt-2 -translate-y-full', TIP_SURFACE, ANCHOR[anchor])}>
      <div className="text-caption-1-medium text-text-primary">{cell.label}</div>
      <TipRow name={series} value={cell.count} swatch={<i className={cx(TIP_SWATCH, TONES[tone].dot)} />} />
    </div>
  );
}

/** 读数的三处文字：页头大数旁的单位、浮层那一行的名字、读屏时每一格的计数（带数字的整句，如「3 次访问」）。 */
export interface HeatWords { unit: CountUnit; series: string; cell: CountUnit }

/** 格子怎么排：`rows` 是一行接一行（星期 × 小时，一行一个星期几）；`weeks` 是一周一列、
 *  一行一个星期几（每日日历），`offset` 是第一列开头空出的格数。 */
export type HeatLayout = { kind: 'rows'; columns: number; rows: number } | { kind: 'weeks'; offset: number };

/** 一张热力图：一格一个计数，指到哪一格读数就换成哪一格。
 *
 * 指到一格时，同一行与同一列的格子留得比其余亮，两条轴上对应的名字加粗：读的是「周三晚上
 * 11 点」，眼睛要能顺着行与列找回两条轴。 */
export function HeatCard(
  { title, words, cells, total, layout, grid = 'dense', axis, footer, tone }:
  {
    title: string; words: HeatWords; cells: HeatCell[]; total: number; layout: HeatLayout; grid?: GridSize;
    axis?: (active: HeatSpot | null, geometry: HeatGeometry) => ReactNode; footer: ReactNode; tone: HeatTone;
  },
) {
  const [shown, setShown] = useState(-1);
  const [stop, setStop] = useState(0);
  const svg = useRef<SVGSVGElement>(null);
  // 数据换了、格子变少时停靠点落回第一格，不让整张图一个停靠点都没有。
  const focusable = stop < cells.length ? stop : 0;
  const { size, step } = GRID[grid];
  const left = axis ? AXIS_LEFT : 0;
  const top = axis ? AXIS_TOP : 0;
  const place = (index: number): HeatSpot => {
    if (layout.kind === 'rows') return { row: Math.floor(index / layout.columns), col: index % layout.columns };
    const slot = index + layout.offset;
    return { row: slot % 7, col: Math.floor(slot / 7) };
  };
  const columns = layout.kind === 'rows' ? layout.columns : Math.ceil((cells.length + layout.offset) / 7);
  const rows = layout.kind === 'rows' ? layout.rows : 7;
  const width = left + columns * step;
  const height = top + rows * step;
  const at = (index: number) => {
    const { row, col } = place(index);
    return { x: left + col * step, y: top + row * step };
  };
  const cell = cells[shown];
  const spot = cell ? place(shown) : null;
  const pin = cell ? at(shown) : null;
  const share = pin ? (pin.x + size / 2) / width : 0;
  const anchor = share < 0.1 ? 'start' : share > 0.9 ? 'end' : 'center';
  const edge = pin ? { start: pin.x, center: pin.x + size / 2, end: pin.x + size }[anchor] : 0;
  /** 指到一格时其余格子淡多少：它本身不淡，同行同列淡一点，其余淡到四成。 */
  const lit = (index: number) => {
    if (!spot || index === shown) return 1;
    const { row, col } = place(index);
    return row === spot.row || col === spot.col ? 0.75 : 0.4;
  };
  const move = (event: KeyboardEvent<SVGRectElement>, index: number) => {
    let next: number | undefined;
    if (layout.kind === 'rows') {
      const rowStart = index - (index % layout.columns);
      next = {
        ArrowLeft: index - 1, ArrowRight: index + 1, ArrowUp: index - layout.columns, ArrowDown: index + layout.columns,
        Home: rowStart, End: Math.min(rowStart + layout.columns, cells.length) - 1,
      }[event.key];
    } else {
      // 一列是一周：上下在同一周里换天，左右跳到前后一周的同一天，Home/End 到这一周的头尾。
      const { row } = place(index);
      next = {
        ArrowUp: row > 0 ? index - 1 : index, ArrowDown: row < 6 ? index + 1 : index,
        ArrowLeft: index - 7, ArrowRight: index + 7,
        Home: Math.max(0, index - row), End: Math.min(index + 6 - row, cells.length - 1),
      }[event.key];
    }
    if (next === undefined) return;
    event.preventDefault();
    if (next < 0 || next >= cells.length || next === index) return;
    setStop(next);
    svg.current?.querySelector<SVGRectElement>(`rect[data-cell="${next}"]`)?.focus();
  };
  return (
    <section className={CHART_CARD}>
      <ChartHead title={title} figure={(cell ? cell.count : total).toLocaleString()}
        note={cell ? cell.label : words.unit(total)} />
      {/* 星期 × 小时有 24 列，压到 320 以下格子和字都读不清，宁可在卡里横滚；
          每日那张只有十几列，跟着卡片缩，最近几天不会藏到右边看不见的地方。 */}
      <div className="relative">
        <div className="min-w-0 overflow-x-auto">
          <svg ref={svg} role="img" aria-label={title} onPointerLeave={() => setShown(-1)}
            viewBox={`0 0 ${width} ${height}`} className={grid === 'dense' ? 'block h-auto min-w-80 w-full' : 'block h-auto w-full'}>
            {axis?.(spot, { left, top, size, step })}
            {cells.map((item, index) => {
              const { x, y } = at(index);
              return (
                <rect key={item.key} data-cell={index} tabIndex={index === focusable ? 0 : -1} role="img"
                  aria-label={`${item.label}${t('shell:format.clauseSeparator')}${words.cell(item.count)}`}
                  x={x} y={y} width={size} height={size} rx={Math.round(size / 5)} fillOpacity={item.share || 1}
                  opacity={lit(index)}
                  className={cx('outline-none transition-opacity duration-200 focus-visible:stroke-border-focus-ring',
                    item.share ? TONES[tone].fill : 'fill-chart-track')}
                  onPointerEnter={() => setShown(index)}
                  onFocus={() => { setShown(index); setStop(index); }} onBlur={() => setShown(-1)}
                  onKeyDown={(event) => move(event, index)} />
              );
            })}
          </svg>
        </div>
        {cell && pin ? (
          <HeatTooltip cell={cell} series={words.series} tone={tone} anchor={anchor}
            left={edge / width * 100} top={pin.y / height * 100} />
        ) : null}
      </div>
      <footer className="flex flex-wrap justify-between gap-3 text-caption-1-regular text-text-secondary">
        {footer}
      </footer>
    </section>
  );
}

/** 轴上的一个名字：对着指到的那一行或那一列时加粗、换主文字色。 */
const axisText = (active: boolean) =>
  (active ? 'fill-text-primary text-caption-1-medium' : 'fill-text-secondary text-caption-1-regular');

/** 左边一列星期，两张图共用。 */
const weekdayAxis = (active: HeatSpot | null, { top, size, step }: HeatGeometry) => WEEKDAYS.map((name, day) => (
  <text key={name} x={0} y={top + day * step + size / 2} dominantBaseline="middle"
    className={axisText(active?.row === day)}>{name}</text>
));

/** 星期 × 小时的坐标：左边一列星期，顶上每隔两小时一个钟点；指到的那个钟点单数也写出来。 */
const hourAxis = (active: HeatSpot | null, geometry: HeatGeometry) => (
  <>
    {weekdayAxis(active, geometry)}
    {Array.from({ length: 24 }, (_, hour) => (hour % 2 && hour !== active?.col ? null : (
      <text key={hour} x={geometry.left + hour * geometry.step} y={8} dominantBaseline="middle"
        className={axisText(active?.col === hour)}>{hour}</text>
    )))}
  </>
);

const monthName = new Intl.DateTimeFormat(interfaceLanguage, { month: 'short', timeZone: 'UTC' });

/** 每日日历的坐标：左边一列星期，顶上在每月 1 号所在那一周写月份。第一列补上开头那个月，
 *  但离下一个月份不到三列时不写，两个月名不叠在一起。指到一格时它所在那个月的名字加粗。 */
function calendarAxis(cells: HeatCell[], offset: number) {
  const marks: { col: number; month: string; name: string }[] = [];
  cells.forEach((cell, index) => {
    if (index && !cell.key.endsWith('-01')) return;
    marks.push({
      col: Math.floor((index + offset) / 7), month: cell.key.slice(0, 7),
      name: monthName.format(new Date(`${cell.key}T00:00:00Z`)),
    });
  });
  if (marks.length > 1 && marks[1]!.col - marks[0]!.col < 3) marks.shift();
  return (active: HeatSpot | null, geometry: HeatGeometry) => {
    const month = active ? cells[active.col * 7 + active.row - offset]?.key.slice(0, 7) : undefined;
    return (
      <>
        {weekdayAxis(active, geometry)}
        {marks.map((mark) => (
          <text key={mark.month} x={geometry.left + mark.col * geometry.step} y={8} dominantBaseline="middle"
            className={axisText(mark.month === month)}>{mark.name}</text>
        ))}
      </>
    );
  };
}

/** 一份活跃计数的两张热力图：星期 × 小时，和最近 91 天。
 *
 * 没有可用记录时留一张只有 `empty` 那句话的卡。 */
export function ActivityHeat(
  { activity, title, dailyTitle, words, tone, empty }:
  {
    activity: ActivityCounts | undefined; title: string; dailyTitle: string;
    words: HeatWords; tone: HeatTone; empty: string;
  },
) {
  const hours = hourGrid(activity);
  const days = dayCalendar(activity);
  if (!days.cells.length) return <ChartEmpty title={title}>{empty}</ChartEmpty>;
  /* 两张卡按各自内容的高度排：星期 × 小时有 24 列，格子比每日那张小一半，同行拉成等高
     会在它下面空出半张卡。 */
  return (
    <div className="inline-grid w-full items-start gap-5 lg:grid-cols-2">
      <HeatCard title={title} words={words} tone={tone}
        cells={hours.cells} total={hours.total} layout={{ kind: 'rows', columns: 24, rows: 7 }} axis={hourAxis}
        footer={<><span>{t('manage:charts.dayByHour')}</span><span>{activity?.timezone || 'UTC+08:00'}</span></>} />
      <HeatCard title={dailyTitle} words={words} tone={tone} grid="roomy"
        cells={days.cells} total={days.total} layout={{ kind: 'weeks', offset: days.offset }}
        axis={calendarAxis(days.cells, days.offset)}
        footer={<><span>{days.start}</span><span>{days.end}</span></>} />
    </div>
  );
}
