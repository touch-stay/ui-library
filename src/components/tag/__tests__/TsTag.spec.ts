import TsTag from '@/components/tag/TsTag.vue';
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';

function mountTag(props: Record<string, unknown> = {}, slots: Record<string, () => unknown> = {}) {
  return mount(TsTag, { props: { value: 'Published', ...props }, slots });
}

describe('TsTag', () => {
  it('renders the value', () => {
    expect(mountTag().text()).toBe('Published');
  });

  it('renders the default slot instead of the value', () => {
    expect(mountTag({}, { default: () => h('b', 'Draft') }).text()).toBe('Draft');
  });

  it('renders the icon slot', () => {
    const wrapper = mountTag({}, { icon: () => h('i', { 'data-test': 'dot' }) });

    expect(wrapper.find('[data-test="dot"]').exists()).toBe(true);
  });

  it.each([
    [undefined, 'bg-badge-neutral-bg', 'text-badge-neutral-fg'],
    ['secondary', 'bg-badge-neutral-bg', 'text-badge-neutral-fg'],
    ['info', 'bg-badge-info-bg', 'text-badge-info-fg'],
    ['success', 'bg-badge-success-bg', 'text-badge-success-fg'],
    ['warn', 'bg-badge-warning-bg', 'text-badge-warning-fg'],
    ['danger', 'bg-badge-error-bg', 'text-badge-error-fg'],
    ['contrast', 'bg-background-surface-inverted', 'text-text-primary-inverted'],
  ])('paints severity "%s"', (severity, background, foreground) => {
    expect(mountTag({ severity }).classes()).toEqual(expect.arrayContaining([background, foreground]));
  });

  it('is a pill when rounded, and a soft rectangle otherwise', () => {
    expect(mountTag({ rounded: true }).classes()).toContain('rounded-full');
    expect(mountTag().classes()).toContain('rounded-sm');
    expect(mountTag().classes()).not.toContain('rounded-full');
  });

  it('truncates a long label instead of overflowing', () => {
    expect(mountTag().find('[data-pc-section="label"]').classes()).toContain('truncate');
  });
});
