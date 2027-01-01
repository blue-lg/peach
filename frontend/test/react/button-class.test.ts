import { expect, it } from 'vitest';
import { buttonStyles } from '@/components/base/buttons/button';
import { SECONDARY_SMALL_BUTTON, SMALL_BUTTON_LABEL } from '../../src/react/components/button-class';

const tokens = (...classes: string[]) => classes.join(' ').split(/\s+/).filter(Boolean).sort();

it('遗留层拼的次要小按钮与 Board UI Button 的档位逐字一致', () => {
  expect(tokens(SECONDARY_SMALL_BUTTON)).toEqual(tokens(buttonStyles.base, buttonStyles.size.small, buttonStyles.variant.secondary));
  expect(tokens(SMALL_BUTTON_LABEL)).toEqual(tokens(buttonStyles.label.small));
});
