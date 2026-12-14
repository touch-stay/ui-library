import TsToggle from '@/components/toggle/TsToggle.vue';
import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { h } from 'vue';

function mountToggle(props: Record<string, unknown> = {}, slots: Record<string, () => unknown> = {}) {
  return mount(TsToggle, { props: { modelValue: false, ...props }, slots });
}

const slider = '[data-pc-section="slider"]';
const handle = '[data-pc-section="handle"]';
const tick = '[data-test="ts-toggle-tick"]';

describe('TsToggle', () => {
  it('exposes a native switch', () => {
    const input = mountToggle().find('input');

    expect(input.attributes('role')).toBe('switch');
    expect(input.attributes('aria-checked')).toBe('false');
  });

  it('emits the new value when switched', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountToggle({ 'onUpdate:modelValue': onUpdate });

    await wrapper.find('input').setValue(true);

    expect(onUpdate).toHaveBeenCalledWith(true);
  });

  it('paints the off state without a tick', () => {
    const wrapper = mountToggle();

    expect(wrapper.find(slider).classes()).toContain('bg-toggle-track-off');
    expect(wrapper.find(handle).classes()).toEqual(expect.arrayContaining(['left-0.5', 'bg-toggle-handle-off']));
    expect(wrapper.find(tick).exists()).toBe(false);
  });

  it('paints the on state, moves the handle and shows the tick', () => {
    const wrapper = mountToggle({ modelValue: true });

    expect(wrapper.find(slider).classes()).toContain('bg-toggle-track-on');
    expect(wrapper.find(slider).classes()).not.toContain('bg-toggle-track-off');
    expect(wrapper.find(handle).classes()).toEqual(expect.arrayContaining(['left-5.5', 'bg-toggle-handle-on']));
    expect(wrapper.find(tick).exists()).toBe(true);
  });

  it('replaces the tick with the handle slot', () => {
    const wrapper = mountToggle({ modelValue: true }, { handle: () => h('i', { 'data-test': 'custom-handle' }) });

    expect(wrapper.find('[data-test="custom-handle"]').exists()).toBe(true);
    expect(wrapper.find(tick).exists()).toBe(false);
  });

  it('shows keyboard focus on the track', () => {
    expect(mountToggle().find('input').classes()).toContain('peer');
    expect(mountToggle().find(slider).classes()).toContain('peer-focus-visible:outline-2');
  });

  it('is natively disabled and dimmed', () => {
    const wrapper = mountToggle({ disabled: true });

    expect(wrapper.find('input').attributes('disabled')).toBe('');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['cursor-not-allowed', 'opacity-40']));
  });

  it('gives the native switch the id a label points at', () => {
    expect(mountToggle({ inputId: 'notifications' }).find('input').attributes('id')).toBe('notifications');
  });
});
