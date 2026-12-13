import TsNotice from '@/components/notice/TsNotice.vue';
import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { h } from 'vue';

function mountNotice(props: Record<string, unknown> = {}, slots: Record<string, () => unknown> = {}) {
  return mount(TsNotice, { props, slots: { default: () => 'Your trial ends in 3 days', ...slots } });
}

const closeButton = '[data-pc-section="closebutton"]';
const root = '[data-pc-name="message"]';

describe('TsNotice', () => {
  it('renders its message and announces it', () => {
    const wrapper = mountNotice();

    expect(wrapper.text()).toContain('Your trial ends in 3 days');
    expect(wrapper.find(root).attributes('role')).toBe('alert');
  });

  it.each([
    [undefined, 'bg-notice-info-bg', 'border-notice-info-border'],
    ['info', 'bg-notice-info-bg', 'border-notice-info-border'],
    ['warn', 'bg-notice-warning-bg', 'border-notice-warning-border'],
    ['error', 'bg-notice-danger-bg', 'border-notice-danger-border'],
    ['success', 'bg-notice-success-bg', 'border-notice-success-border'],
    ['secondary', 'bg-notice-neutral-bg', 'border-notice-neutral-border'],
  ])('paints severity "%s"', (severity, background, border) => {
    expect(mountNotice({ severity }).find(root).classes()).toEqual(expect.arrayContaining([background, border]));
  });

  it('colours the icon by severity', () => {
    const wrapper = mountNotice({ severity: 'error', icon: 'pi pi-exclamation-triangle' });

    expect(wrapper.find('[data-pc-section="icon"]').classes()).toContain('text-notice-danger-icon');
  });

  it('renders a custom icon slot', () => {
    const wrapper = mountNotice({}, { icon: () => h('i', { 'data-test': 'custom-icon' }) });

    expect(wrapper.find('[data-test="custom-icon"]').exists()).toBe(true);
  });

  it('has no close button unless closable', () => {
    expect(mountNotice().find(closeButton).exists()).toBe(false);
  });

  it('disappears and reports it when the close button is pressed', async () => {
    const onClose = vi.fn();
    const wrapper = mountNotice({ closable: true, onClose });

    await wrapper.find(closeButton).trigger('click');

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(wrapper.find(root).isVisible()).toBe(false);
  });

  it('keeps keyboard focus visible on the close button', () => {
    const wrapper = mountNotice({ closable: true });

    expect(wrapper.find(closeButton).classes()).toContain('focus-visible:outline-2');
  });
});
