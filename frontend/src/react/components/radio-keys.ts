/* 自己画的一排互斥键按单选组读：组是 `radiogroup`，键是 `role="radio"` 的 `<button>`，
 * 选中与否写 `aria-checked`。
 *
 * 用在换不成 React Aria `RadioGroup` 的几排：筛选浮层上带滑动玻璃的视图、状态、范围键（玻璃按
 * `[aria-checked="true"]` 找落点，键里是遗留层拼的雪碧图），和色块网格。键盘照单选组的约定：
 * 只有选中那一枚进 Tab 序列，方向键在组内走并当场选中，Home、End 到两头；禁用和收起的键跳过。 */
import type { KeyboardEvent } from 'react';

/** 一枚键的单选属性。整组都没选中时把 `first` 给第一枚，免得 Tab 进不来。 */
export function radioKey(checked: boolean, first = false) {
  return { role: 'radio' as const, 'aria-checked': checked, tabIndex: checked || first ? 0 : -1 };
}

const STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/** 接在组上。方向键选中下一枚时走那枚自己的 `click`，与指针点下去是同一条路。 */
export function radioGroupKeys(event: KeyboardEvent<HTMLElement>) {
  const step = STEP[event.key];
  if (!step && event.key !== 'Home' && event.key !== 'End') return;
  const radios = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')]
    .filter(radio => !radio.matches(':disabled, [aria-disabled="true"]') && !radio.closest('[hidden]'));
  const at = radios.indexOf(event.target as HTMLElement);
  if (at < 0) return;
  event.preventDefault();
  const rtl = step && getComputedStyle(event.currentTarget).direction === 'rtl' && /Left|Right/.test(event.key);
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? radios.length - 1
    : (at + (rtl ? -step : step) + radios.length) % radios.length;
  const target = radios[next];
  if (!target || target === radios[at]) return;
  target.focus();
  target.click();
}
