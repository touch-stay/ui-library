import TsSelect from '@/components/select/TsSelect.vue';
import { mount, type VueWrapper } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { h } from 'vue';

const OPTIONS = [
  { name: 'English', code: 'en' },
  { name: 'German', code: 'de' },
  { name: 'Spanish', code: 'es' },
];

let wrapper: VueWrapper | undefined;

function mountSelect(props: Record<string, unknown> = {}, slots: Record<string, (scope: never) => unknown> = {}) {
  wrapper = mount(TsSelect, {
    attachTo: document.body,
    props: { options: OPTIONS, optionLabel: 'name', optionValue: 'code', placeholder: 'Language', ...props },
    slots,
  });

  return wrapper;
}

function optionElements(): HTMLElement[] {
  return [...document.body.querySelectorAll<HTMLElement>('[data-pc-section="option"]')];
}

const label = '[data-pc-section="label"]';

beforeEach(() => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  vi.unstubAllGlobals();
});

describe('TsSelect', () => {
  it('shows the placeholder in the placeholder colour when nothing is selected', () => {
    const select = mountSelect();

    expect(select.find(label).text()).toBe('Language');
    expect(select.find(label).classes()).toContain('text-input-text-placeholder');
  });

  it('shows the selected option label in the value colour', () => {
    const select = mountSelect({ modelValue: 'de' });

    expect(select.find(label).text()).toBe('German');
    expect(select.find(label).classes()).toContain('text-input-text-value');
    expect(select.find(label).classes()).not.toContain('text-input-text-placeholder');
  });

  it('lists the options only after it is opened', async () => {
    const select = mountSelect();

    expect(optionElements()).toHaveLength(0);

    await select.trigger('click');

    expect(optionElements().map((option) => option.textContent?.trim())).toEqual(['English', 'German', 'Spanish']);
  });

  it('emits the value of the option the user picks', async () => {
    const onUpdate = vi.fn();
    const select = mountSelect({ 'onUpdate:modelValue': onUpdate });

    await select.trigger('click');
    optionElements()[2]?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));

    expect(onUpdate).toHaveBeenCalledWith('es');
  });

  it('highlights the selected option in the list', async () => {
    const select = mountSelect({ modelValue: 'de' });

    await select.trigger('click');
    const [english, german] = optionElements();

    expect(german?.className).toContain('bg-menu-item-background-active');
    expect(english?.className).not.toContain('bg-menu-item-background-active');
  });

  it('renders a custom option slot', async () => {
    const select = mountSelect(
      {},
      { option: (scope: { option: { code: string } }) => h('b', { 'data-test': 'flag' }, scope.option.code) },
    );

    await select.trigger('click');

    expect(optionElements()[0]?.querySelector('[data-test="flag"]')?.textContent).toBe('en');
  });

  it.each([
    [undefined, 'h-input-medium-height', 'px-input-medium-padding-x'],
    ['large', 'h-input-large-height', 'px-input-large-padding-x'],
    ['small', 'h-6', 'px-input-small-padding-x'],
  ])('applies size "%s"', (size, height, paddingX) => {
    expect(mountSelect({ size }).classes()).toEqual(expect.arrayContaining([height, paddingX]));
  });

  it('uses the default border, and the error border when invalid', () => {
    expect(mountSelect().classes()).toContain('border-input-border-default');
    expect(mountSelect({ invalid: true }).classes()).toContain('border-input-border-error');
  });

  it('does not open when disabled and is painted with the disabled tokens', async () => {
    const select = mountSelect({ disabled: true });

    await select.trigger('click');

    expect(optionElements()).toHaveLength(0);
    expect(select.classes()).toEqual(
      expect.arrayContaining(['bg-input-background-disabled', 'border-input-border-disabled', 'cursor-not-allowed']),
    );
  });

  it('stretches to the container width when fluid', () => {
    expect(mountSelect({ fluid: true }).classes()).toContain('w-full');
  });
});
