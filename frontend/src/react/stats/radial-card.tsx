/* 库存的径向图：一段一圈，读数跟着指到的那一段走。
 *
 * 圈由 EvilCharts 的 `EvilRadialChart` 画，颜色按 `chart-1`…`chart-6` 循环，满圈是最长那段的
 * 1.1 倍（`radialCeiling`）。段数超过六个时并掉尾部（`radialSlices`），不为 0 的段至少画一小截
 * 弧（`radialArc`），浮层与读数仍是原始数。高亮是 React 状态：指针进出与点选各管一件事——扫过去是看一眼，
 * 点下去是钉住。图下那排格子是同一份状态的按钮，键盘也够得着；上游的可点选图例只有一个
 * 选中态，分不出「看一眼」和「钉住」，所以圈的形状与点击走 `radialBarProps` 接到这里。
 * 差异登记在 `../evilcharts/ORIGIN.md`。 */
import { cx } from '@/utils/cx';
import { useState } from 'react';
import { Sector, type SectorProps } from 'recharts';

import { fmtSize } from '@peach/legacy/core';

import { RiArrowRightLine } from '@remixicon/react';

import { ButtonLink } from '@/components/base/buttons/button';
import { EvilRadialChart } from '@/registry/charts/recharts-radial-chart';

import { type CountUnit } from '../charts/bar-card';
import { CHART_CARD, ChartEmpty, sliceConfig, sliceKey } from '../charts/chart-card';
import { ChartTip } from '../charts/chart-tip';
import { SourceMark } from '../settings/section';
import { radialArc, radialBarSize, radialCeiling, radialSlices, type RadialSlice } from './stats';
import { t } from '../../i18n';

/** 六档图表色循环。类名写成整串，Tailwind 扫得到。 */
const TILE_SWATCH = [
  'bg-chart-1', 'bg-chart-2', 'bg-chart-3',
  'bg-chart-4', 'bg-chart-5', 'bg-chart-6',
];
/* 钉住某一段时那一格换成这一段自己的颜色：旧 `.board-radial-tiles>button[aria-pressed]`
 * 是同色 10% 混底加一圈 1px 同色内描边。换成中性色的话，六格里哪一格被钉住是认不出来的。 */
const TILE_PINNED = [
  'aria-pressed:bg-chart-1/10 aria-pressed:ring-chart-1',
  'aria-pressed:bg-chart-2/10 aria-pressed:ring-chart-2',
  'aria-pressed:bg-chart-3/10 aria-pressed:ring-chart-3',
  'aria-pressed:bg-chart-4/10 aria-pressed:ring-chart-4',
  'aria-pressed:bg-chart-5/10 aria-pressed:ring-chart-5',
  'aria-pressed:bg-chart-6/10 aria-pressed:ring-chart-6',
];

export function RadialCard(
  { title, rows, empty, unit = (count) => t('manage:radialCard.videoUnit', { count }) }: { title: string; rows: RadialSlice[]; empty: string; unit?: CountUnit },
) {
  /* 钉住的那一段和指针扫过的那一段分开记：扫过去要能回到钉住的那一段，合成一个状态的话
     鼠标一离开就把用户点下的选择也擦了。 */
  const [pinned, setPinned] = useState(-1);
  const [hovered, setHovered] = useState(-1);
  const slices = radialSlices(rows);
  if (!slices.length) return <ChartEmpty title={title}>{empty}</ChartEmpty>;

  const focus = hovered >= 0 ? hovered : pinned;
  const total = slices.reduce((sum, row) => sum + row.value, 0);
  const shown = slices[focus];
  /* 钉住一段才给去首页的链接：扫过去只是看一眼，链接跟着指针闪会点错。 */
  const opened = slices[pinned]?.href ? slices[pinned] : undefined;
  const toggle = (index: number) => setPinned((at) => (at === index ? -1 : index));
  const ceiling = radialCeiling(slices.map((row) => row.value));
  /* 原始数放 `count` 列，不叫 `value`：Recharts 算扇区时把这一行展开后又写一遍 `value`，填的是
     画图那一列（`arc`），浮层读到的就成了垫高的弧长。 */
  const data = slices.map((row, index) => (
    { slice: sliceKey(index), count: row.value, arc: radialArc(row.value, ceiling) }));

  return (
    <section className={CHART_CARD}>
      {/* 读数卡的排法：标题一行，右上角放去处；大数后面紧跟单位。去处是次级小按钮带箭头，
          钉住一段才出现，标题行留够按钮的高度，出现时下面不跳。 */}
      <header className="flex min-w-0 flex-col gap-1">
        <span className="flex min-h-8 items-center justify-between gap-3">
          <h3 className="flex min-w-0 items-center gap-1.5 text-title-2-medium wrap-anywhere text-text-primary">
            {shown?.mark ? <SourceMark mark={shown.mark} /> : null}{shown ? shown.name : title}
          </h3>
          {opened ? <ButtonLink href={opened.href} variant="secondary" size="small" trailingIcon={RiArrowRightLine}
            className="shrink-0" aria-label={t('manage:radialCard.openInCatalog', { name: opened.name })} data-radial-open="">
            {t('manage:radialCard.openInCatalogShort')}</ButtonLink> : null}
        </span>
        <span className="flex items-baseline gap-1.5">
          <b className="text-display-4-medium tabular-nums text-text-primary">
            {(shown ? shown.value : total).toLocaleString()}
          </b>
          <small className="text-body-2-regular text-text-secondary">{unit(shown ? shown.value : total)}</small>
        </span>
      </header>
      <div role="img" aria-label={title} onPointerLeave={() => setHovered(-1)}>
        <EvilRadialChart data={data} nameKey="slice" config={sliceConfig(slices.map((row) => row.name))}
          max={ceiling} innerRadius="22%"
          className="aspect-auto h-75 max-sm:h-65">
          <EvilRadialChart.RadialBar dataKey="arc" barSize={radialBarSize(slices.length)} radialBarProps={{
            shape: (props: SectorProps & { index?: number }) => (
              <Sector {...props}
                opacity={focus >= 0 && focus !== props.index ? 0.3 : 1}
                className="cursor-pointer transition-opacity duration-200" />
            ),
            onClick: (_entry: unknown, index: number) => toggle(index),
            onMouseEnter: (_entry: unknown, index: number) => setHovered(index),
          }} />
          <ChartTip nameKey="slice" valueKey="count" hideLabel />
        </EvilRadialChart>
      </div>
      <div className="inline-grid w-full grid-cols-3 gap-2 max-sm:grid-cols-2">
        {slices.map((row, index) => (
          <button key={sliceKey(index)} type="button" aria-pressed={pinned === index}
            onClick={() => toggle(index)}
            onPointerEnter={() => setHovered(index)} onPointerLeave={() => setHovered(-1)}
            onFocus={() => setHovered(index)} onBlur={() => setHovered(-1)}
            className={cx('flex min-w-0 cursor-pointer flex-col items-start gap-1 rounded-xl bg-background-tertiary-default p-2.5 text-left outline-none aria-pressed:ring-1 aria-pressed:ring-inset focus-visible:ring-2 focus-visible:ring-border-focus-ring', TILE_PINNED[index % 6])}>
            {/* 名字折成几行时色块跟第一行对齐，不悬在几行中间。 */}
            <span className="flex min-w-0 max-w-full items-start gap-1.5 text-caption-1-regular text-text-secondary">
              <i aria-hidden className={cx('mt-0.5 size-3 shrink-0 rounded-sm', TILE_SWATCH[index % 6])} />
              <span className="inline-flex min-w-0 items-start gap-1.5 wrap-anywhere">
                {row.mark ? <SourceMark mark={row.mark} /> : null}{row.name}
              </span>
            </span>
            <b className="text-title-2-medium tabular-nums text-text-primary">{row.value.toLocaleString()}</b>
            {row.bytes != null ? <small className="text-caption-1-regular text-text-secondary">{fmtSize(row.bytes)}</small> : null}
          </button>
        ))}
      </div>
    </section>
  );
}
