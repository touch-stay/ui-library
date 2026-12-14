import TsRadio from '@/components/radio/TsRadio.vue';
import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';

function mountRadio(props: Record<string, unknown> = {}) {
  return mount(TsRadio, { props: { value: 'weekly', modelValue: 'daily', name: 'frequency', ...props } });
}

const box = '[data-pc-section="box"]';
const dot = '[data-pc-section="icon"]';

describe('TsRadio', () => {
  it('renders a native radio in its group', () => {
    const input = mountRadio().find('input');

    expect(input.attributes('type')).toBe('radio');
    expect(input.attributes('name')).toBe('frequency');
  });

  it('emits its value when chosen', async () => {
    const onUpdate = vi.fn();
    const wrapper = mountRadio({ 'onUpdate:modelValue': onUpdate });

    await wrapper.find('input').setValue(true);

    expect(onUpdate).toHaveBeenCalledWith('weekly');
  });

  it('paints the circle unchecked and hides the dot', () => {
    const wrapper = mountRadio();

    expect(wrapper.find(box).classes()).toEqual(
      expect.arrayContaining(['rounded-full', 'bg-checkbox-background-unchecked', 'border-checkbox-border-default']),
    );
    expect(wrapper.find(dot).classes()).toContain('hidden');
  });

  it('paints the circle checked and shows the dot', () => {
    const wrapper = mountRadio({ modelValue: 'weekly' });

    expect(wrapper.find(box).classes()).toContain('bg-checkbox-background-checked');
    expect(wrapper.find(dot).classes()).toContain('bg-checkbox-tick-default');
    expect(wrapper.find(dot).classes()).not.toContain('hidden');
  });

  it.each([
    ['small', 'size-3', 'size-0.5'],
    [undefined, 'size-4', 'size-1'],
    ['large', 'size-5', 'size-2'],
  ])('applies size "%s"', (size, circleSize, dotSize) => {
    const wrapper = mountRadio({ size, modelValue: 'weekly' });

    expect(wrapper.classes()).toContain(circleSize);
    expect(wrapper.find(dot).classes()).toContain(dotSize);
  });

  it('shows keyboard focus on the circle', () => {
    expect(mountRadio().find('input').classes()).toContain('peer');
    expect(mountRadio().find(box).classes()).toContain('peer-focus-visible:outline-2');
  });

  it('is natively disabled and dimmed', () => {
    const wrapper = mountRadio({ disabled: true });

    expect(wrapper.find('input').attributes('disabled')).toBe('');
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['cursor-not-allowed', 'opacity-64']));
  });

  it('gives the native radio the id a label points at', () => {
    expect(mountRadio({ inputId: 'weekly' }).find('input').attributes('id')).toBe('weekly');
  });
});
