import { afterEach, describe, expect, it, vi } from 'vitest';
import { canCaptureFeedbackTab } from '../../src/react/feedback/capture';

describe('反馈截图能否抓取当前标签页', () => {
  afterEach(() => { vi.unstubAllGlobals(); });

  it('浏览器有 getDisplayMedia 但没有 MediaStreamTrack 时答否，不抛 ReferenceError', () => {
    vi.stubGlobal('navigator', { ...navigator, mediaDevices: { getDisplayMedia() {}, setCaptureHandleConfig() {} } });
    vi.stubGlobal('MediaStreamTrack', undefined);
    expect(() => canCaptureFeedbackTab()).not.toThrow();
    expect(canCaptureFeedbackTab()).toBe(false);
  });
});
