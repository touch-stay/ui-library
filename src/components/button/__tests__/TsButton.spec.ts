import TsButton from '@/components/button/TsButton.vue';
import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { h } from 'vue';

function mountButton(props: Record<string, unknown> = {}, slots: Record<string, () => unknown> = {}) {
  return mount(TsButton, { props: { label: 'Save', ...props }, slots });
}

describe('TsButton', () => {
  describe('content', () => {
    it('renders the label prop', () => {
      expect(mountButton().text()).toBe('Save');
    });

    it('renders the default slot instead of the label', () => {
      const wrapper = mountButton({}, { default: () => h('em', 'Custom') });

      expect(wrapper.find('em').text()).toBe('Custom');
      expect(wrapper.text()).toBe('Custom');
    });

    it('renders the icon slot next to the label', () => {
      const wrapper = mountButton({}, { icon: () => h('i', { 'data-test': 'icon' }) });

      expect(wrapper.find('[data-test="icon"]').exists()).toBe(true);
      expect(wrapper.text()).toBe('Save');
    });

    it('renders as a native button on the root element', () => {
      expect(mountButton().element.tagName).toBe('BUTTON');
    });
  });

  describe('variant', () => {
    it('is primary when no severity is given', () => {
      expect(mountButton().classes()).toContain('bg-button-primary-bg-default');
    });

    it.each([
      ['primary', 'bg-button-primary-bg-default', 'text-button-primary-fg-default'],
      ['secondary', 'bg-button-secondary-bg-default', 'text-button-secondary-fg-default'],
      ['soft', 'bg-button-soft-bg-default', 'text-button-soft-fg-default'],
      ['danger', 'bg-button-danger-bg-default', 'text-button-danger-fg-default'],
    ])('paints severity "%s"', (severity, background, foreground) => {
      const classes = mountButton({ severity }).classes();

      expect(classes).toContain(background);
      expect(classes).toContain(foreground);
    });

    it.each([[{ variant: 'text' }], [{ text: true }]])('is ghost for %o', (props) => {
      const classes = mountButton(props).classes();

      expect(classes).toContain('bg-button-ghost-bg-default');
      expect(classes).not.toContain('bg-button-primary-bg-default');
    });

    it('changes background on hover and shows the active stroke only while enabled', () => {
      const classes = mountButton().classes();

      expect(classes).toContain('enabled:hover:bg-button-primary-bg-hover');
      expect(classes).toContain('enabled:active:bg-button-primary-bg-active');
      expect(classes).toContain('enabled:active:ring-button-primary-stroke-active');
    });

    it('keeps a visible keyboard focus indicator', () => {
      const classes = mountButton().classes();

      expect(classes).toContain('focus-visible:outline-2');
      expect(classes).not.toContain('focus:outline-none');
    });
  });

  describe('size', () => {
    it.each([
      [undefined, 'min-h-8', 'px-button-medium-padding-x', 'py-button-medium-padding-y', 'gap-button-medium-gap'],
      ['small', 'min-h-6', 'px-button-small-padding-x', 'py-button-small-padding-y', 'gap-button-small-gap'],
      ['large', 'min-h-10', 'px-button-large-padding-x', 'py-button-large-padding-y', 'gap-button-large-gap'],
    ])('applies size "%s"', (size, height, paddingX, paddingY, gap) => {
      const classes = mountButton({ size }).classes();

      expect(classes).toEqual(expect.arrayContaining([height, paddingX, paddingY, gap]));
    });

    it('stretches to the container width when fluid', () => {
      expect(mountButton({ fluid: true }).classes()).toContain('w-full');
    });
  });

  describe('icon-only', () => {
    it('is a square without horizontal padding', () => {
      const classes = mountButton({ label: undefined, icon: 'pi pi-plus', 'aria-label': 'Add' }).classes();

      expect(classes).toContain('aspect-square');
      expect(classes).not.toContain('px-button-medium-padding-x');
    });

    it('uses the muted icon colour when ghost', () => {
      const classes = mountButton({ label: undefined, icon: 'pi pi-plus', text: true, 'aria-label': 'Add' }).classes();

      expect(classes).toContain('text-button-ghost-fg-default-icon');
      expect(classes).not.toContain('text-button-ghost-fg-default');
    });

    it('keeps its padding when it has a label', () => {
      const classes = mountButton({ icon: 'pi pi-plus' }).classes();

      expect(classes).toContain('px-button-medium-padding-x');
      expect(classes).not.toContain('aspect-square');
    });
  });

  describe('disabled and loading', () => {
    it('is natively disabled and painted with the disabled tokens', () => {
      const wrapper = mountButton({ disabled: true });

      expect(wrapper.attributes('disabled')).toBe('');
      expect(wrapper.classes()).toEqual(
        expect.arrayContaining(['bg-button-primary-bg-disabled', 'text-button-primary-fg-disabled', 'opacity-40']),
      );
      expect(wrapper.classes()).not.toContain('bg-button-primary-bg-default');
    });

    it('blocks interaction while loading without looking disabled', () => {
      const wrapper = mountButton({ loading: true });

      expect(wrapper.attributes('disabled')).toBe('');
      expect(wrapper.classes()).toContain('bg-button-primary-bg-default');
      expect(wrapper.classes()).not.toContain('opacity-40');
    });

    it('spins the loading icon', () => {
      const wrapper = mountButton({ loading: true });

      expect(wrapper.find('[data-pc-section="loadingicon"]').classes()).toContain('animate-spin');
    });
  });

  describe('pass-through', () => {
    it('calls the click listener', async () => {
      const onClick = vi.fn();
      const wrapper = mountButton({ onClick });

      await wrapper.trigger('click');

      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('puts attributes on the root element', () => {
      const wrapper = mountButton({ type: 'submit', 'data-test': 'save', 'aria-label': 'Save changes' });

      expect(wrapper.attributes('type')).toBe('submit');
      expect(wrapper.attributes('data-test')).toBe('save');
      expect(wrapper.attributes('aria-label')).toBe('Save changes');
    });

    it('keeps a class the consumer adds', () => {
      expect(mountButton({ class: 'mt-4' }).classes()).toContain('mt-4');
    });
  });
});
