import { afterEach, describe, expect, it, vi } from 'vitest';

describe('Popover 兼容入口', () => {
  afterEach(() => { vi.resetModules(); vi.unstubAllGlobals(); });

  it('浏览器没有 popover 时不调用 :popover-open，也不抛错', async () => {
    const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
    const saved = proto.showPopover;
    delete proto.showPopover;
    try {
      const { popoverSupported, popoverOpen, openPopover, closePopover } = await import('../src/ui-kit/popover');
      const element = document.createElement('div');
      const matches = vi.spyOn(element, 'matches').mockImplementation(() => { throw new SyntaxError("':popover-open' is not a valid selector") });
      expect(popoverSupported).toBe(false);
      expect(popoverOpen(element)).toBe(false);
      expect(() => { openPopover(element); closePopover(element); }).not.toThrow();
      expect(matches).not.toHaveBeenCalled();
    } finally {
      proto.showPopover = saved;
    }
  });

  it('支持时只在状态需要变化时开关', async () => {
    const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
    const saved = proto.showPopover;
    proto.showPopover = function () {};
    try {
      const { openPopover, closePopover } = await import('../src/ui-kit/popover');
      let open = false;
      const element = document.createElement('div');
      vi.spyOn(element, 'matches').mockImplementation((selector: string) => selector === ':popover-open' && open);
      element.showPopover = vi.fn(() => { open = true });
      element.hidePopover = vi.fn(() => { open = false });
      openPopover(element); openPopover(element);
      expect(element.showPopover).toHaveBeenCalledTimes(1);
      closePopover(element); closePopover(element);
      expect(element.hidePopover).toHaveBeenCalledTimes(1);
    } finally {
      proto.showPopover = saved;
    }
  });
});
