import TsInput from '@/components/input/TsInput.vue';
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

function mountInput(props: Record<string, unknown> = {}) {
  return mount(TsInput, { props });
}

describe('TsInput', () => {
  it('renders a native input as the root element', () => {
    expect(mountInput().element.tagName).toBe('INPUT');
  });

  it('shows the model value and emits what the user types', async () => {
    const wrapper = mountInput({ modelValue: 'Villa' });

    expect((wrapper.element as HTMLInputElement).value).toBe('Villa');

    await wrapper.setValue('Villa Maria');

    expect(wrapper.emitted('update:modelValue')).toEqual([['Villa Maria']]);
  });

  it.each([
    [undefined, 'h-input-medium-height', 'px-input-medium-padding-x', 'text-ui-default'],
    ['large', 'h-input-large-height', 'px-input-large-padding-x', 'text-ui-default'],
    ['small', 'h-6', 'px-input-small-padding-x', 'text-ui-small'],
  ])('applies size "%s"', (size, height, paddingX, text) => {
    expect(mountInput({ size }).classes()).toEqual(expect.arrayContaining([height, paddingX, text]));
  });

  it('uses the default border and turns it active on focus', () => {
    const classes = mountInput().classes();

    expect(classes).toContain('border-input-border-default');
    expect(classes).toContain('focus:border-input-border-active');
  });

  it('marks an invalid field for sighted users and assistive technology', () => {
    const wrapper = mountInput({ invalid: true });

    expect(wrapper.classes()).toContain('border-input-border-error');
    expect(wrapper.classes()).not.toContain('border-input-border-default');
    expect(wrapper.attributes('aria-invalid')).toBe('true');
  });

  it('is natively disabled and painted with the disabled tokens', () => {
    const wrapper = mountInput({ disabled: true });

    expect(wrapper.attributes('disabled')).toBe('');
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['bg-input-background-disabled', 'border-input-border-disabled', 'cursor-not-allowed']),
    );
  });

  it('stretches to the container width when fluid', () => {
    expect(mountInput({ fluid: true }).classes()).toContain('w-full');
  });

  it('puts attributes on the native input', () => {
    const wrapper = mountInput({ id: 'guest-name', placeholder: 'e.g. john@doe.com', type: 'email' });

    expect(wrapper.attributes('id')).toBe('guest-name');
    expect(wrapper.attributes('placeholder')).toBe('e.g. john@doe.com');
    expect(wrapper.attributes('type')).toBe('email');
  });
});
