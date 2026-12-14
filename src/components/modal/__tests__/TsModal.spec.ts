import TsModal from '@/components/modal/TsModal.vue';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { h } from 'vue';

let wrapper: VueWrapper | undefined;

async function mountModal(props: Record<string, unknown> = {}, slots: Record<string, () => unknown> = {}) {
  wrapper = mount(TsModal, {
    attachTo: document.body,
    props: { visible: true, modal: true, header: 'Edit guidebook', ...props },
    slots: { default: () => h('p', { 'data-test': 'body' }, 'Body text'), ...slots },
  });
  await flushPromises();

  return wrapper;
}

function inBody(selector: string): HTMLElement | null {
  return document.body.querySelector<HTMLElement>(selector);
}

const dialog = '[role="dialog"]';
const mask = '[data-pc-section="mask"]';

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('TsModal', () => {
  it('renders nothing while not visible', async () => {
    await mountModal({ visible: false });

    expect(inBody(dialog)).toBeNull();
  });

  it('renders a modal dialog named by its title', async () => {
    await mountModal();
    const title = inBody('[data-pc-section="title"]');

    expect(inBody(dialog)?.getAttribute('aria-modal')).toBe('true');
    expect(title?.textContent).toBe('Edit guidebook');
    expect(inBody(dialog)?.getAttribute('aria-labelledby')).toBe(title?.id);
  });

  it('renders the body and the footer slot', async () => {
    await mountModal({}, { footer: () => h('button', { 'data-test': 'save' }, 'Save') });

    expect(inBody('[data-test="body"]')?.textContent).toBe('Body text');
    expect(inBody('[data-pc-section="footer"] [data-test="save"]')?.textContent).toBe('Save');
  });

  it('renders a custom header slot', async () => {
    await mountModal({}, { header: () => h('h3', { 'data-test': 'custom-header' }, 'Custom') });

    expect(inBody('[data-pc-section="header"] [data-test="custom-header"]')?.textContent).toBe('Custom');
  });

  it('asks to close when the close button is pressed', async () => {
    const onUpdateVisible = vi.fn();
    await mountModal({ 'onUpdate:visible': onUpdateVisible });

    inBody('[data-pc-section="header"] button')?.click();

    expect(onUpdateVisible).toHaveBeenCalledWith(false);
  });

  it('has no close button when not closable', async () => {
    await mountModal({ closable: false });

    expect(inBody('[data-pc-section="header"] button')).toBeNull();
  });

  it('dims the page behind a modal dialog and centres it', async () => {
    await mountModal();

    expect(inBody(mask)?.className).toContain('bg-background-surface-inverted/50');
    expect(inBody(mask)?.className).toContain('fixed');
    expect(inBody(mask)?.className).toContain('items-center');
  });

  it('leaves the page usable behind a non-modal dialog', async () => {
    await mountModal({ modal: false });

    expect(inBody(mask)?.className).toContain('pointer-events-none');
    expect(inBody(mask)?.className).not.toContain('bg-background-surface-inverted/50');
  });

  it('paints the panel and lets only the body scroll', async () => {
    await mountModal();

    expect(inBody(dialog)?.className).toContain('bg-background-elevated');
    expect(inBody(dialog)?.className).toContain('max-w-136');
    expect(inBody('[data-pc-section="content"]')?.className).toContain('overflow-y-auto');
  });
});
