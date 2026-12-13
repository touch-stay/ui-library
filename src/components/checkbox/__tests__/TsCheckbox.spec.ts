import TsCheckbox from '@/components/checkbox/TsCheckbox.vue';
import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { h } from 'vue';

function mountCheckbox(props: Record<string, unknown> = {}, slots: Record<string, () => unknown> = {}) {
  return mount(TsCheckbox, { props: { binary: true, modelValue: false, ...props }, slots });
}

const box = '[data-pc-section="box"]';
const icon = '[data-pc-section="icon"]';

describe('TsCheckbox', () => {
  it('emits the new value when the native checkbox changes', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountCheckbox({ 'onUpdate:modelValue': onUpdate });

    await wrapper.find('input').setValue(true);

    expect(onUpdate).toHaveBeenCalledWith(true);
  });

  it('paints the box unchecked without a tick', () => {
    const wrapper = mountCheckbox();

    expect(wrapper.find(box).classes()).toEqual(
      expect.arrayContaining(['bg-checkbox-background-unchecked', 'border-checkbox-border-default']),
    );
    expect(wrapper.find(icon).exists()).toBe(false);
  });

  it('paints the box checked with a tick', () => {
    const wrapper = mountCheckbox({ modelValue: true });

    expect(wrapper.find(box).classes()).toContain('bg-checkbox-background-checked');
    expect(wrapper.find(box).classes()).not.toContain('bg-checkbox-background-unchecked');
    expect(wrapper.find(icon).classes()).toContain('text-checkbox-tick-default');
  });

  it('paints an indeterminate box as active', () => {
    const wrapper = mountCheckbox({ indeterminate: true });

    expect(wrapper.find(box).classes()).toContain('bg-checkbox-background-checked');
    expect(wrapper.find(icon).exists()).toBe(true);
  });

  it.each([
    ['small', 'size-3'],
    [undefined, 'size-4'],
    ['large', 'size-5'],
  ])('applies size "%s"', (size, boxSize) => {
    expect(mountCheckbox({ size }).classes()).toContain(boxSize);
  });

  it('shows keyboard focus on the box', () => {
    expect(mountCheckbox().find('input').classes()).toContain('peer');
    expect(mountCheckbox().find(box).classes()).toContain('peer-focus-visible:outline-2');
  });

  it('is natively disabled and dimmed', () => {
    const wrapper = mountCheckbox({ disabled: true, modelValue: true });

    expect(wrapper.find('input').attributes('disabled')).toBe('');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['cursor-not-allowed', 'opacity-64']));
    expect(wrapper.find(icon).classes()).toContain('text-checkbox-tick-disabled');
  });

  it('marks an invalid unchecked box', () => {
    expect(mountCheckbox({ invalid: true }).find(box).classes()).toContain('border-border-error');
  });

  it('gives the native checkbox the id a label points at', () => {
    expect(mountCheckbox({ inputId: 'terms' }).find('input').attributes('id')).toBe('terms');
  });

  it('renders a custom icon slot', () => {
    const wrapper = mountCheckbox({ modelValue: true }, { icon: () => h('i', { 'data-test': 'custom-tick' }) });

    expect(wrapper.find('[data-test="custom-tick"]').exists()).toBe(true);
  });
});
