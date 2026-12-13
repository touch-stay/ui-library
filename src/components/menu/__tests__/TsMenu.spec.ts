import TsMenu from '@/components/menu/TsMenu.vue';
import { mount, type VueWrapper } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { h, nextTick } from 'vue';

let wrapper: VueWrapper | undefined;

function createModel(command = vi.fn()) {
  return [
    { label: 'Rename', command },
    { label: 'Duplicate' },
    { separator: true },
    { label: 'Delete', disabled: true },
  ];
}

function mountMenu(props: Record<string, unknown> = {}, slots: Record<string, (scope: never) => unknown> = {}) {
  wrapper = mount(TsMenu, { attachTo: document.body, props: { model: createModel(), ...props }, slots });

  return wrapper;
}

function inBody(selector: string): HTMLElement[] {
  return [...document.body.querySelectorAll<HTMLElement>(selector)];
}

const item = '[data-pc-section="item"]';
const itemLink = '[data-pc-section="itemlink"]';

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

describe('TsMenu', () => {
  it('lists its items as a menu', () => {
    mountMenu();

    expect(inBody('[role="menu"]')).toHaveLength(1);
    expect(inBody(item).map((element) => element.textContent?.trim())).toEqual(['Rename', 'Duplicate', 'Delete']);
  });

  it('runs the command of the item the user picks', () => {
    const command = vi.fn();
    mountMenu({ model: createModel(command) });

    inBody(itemLink)[0]?.click();

    expect(command).toHaveBeenCalledTimes(1);
  });

  it('draws a separator between groups', () => {
    mountMenu();

    expect(inBody('[data-pc-section="separator"]')[0]?.className).toContain('bg-border-default');
  });

  it('dims a disabled item and marks it for assistive technology', () => {
    mountMenu();
    const deleteItem = inBody(item)[2];

    expect(deleteItem?.getAttribute('aria-disabled')).toBe('true');
    expect(deleteItem?.className).toContain('opacity-40');
  });

  it('sizes and paints items with the menu-item tokens', () => {
    mountMenu();

    expect(inBody(itemLink)[0]?.className).toContain('px-menu-item-default-padding-x');
    expect(inBody('[data-pc-section="itemcontent"]')[0]?.className).toContain('hover:bg-menu-item-background-hover');
  });

  it('renders a custom item slot', () => {
    mountMenu(
      {},
      { item: (scope: { item: { label: string } }) => h('b', { 'data-test': 'custom' }, scope.item.label) },
    );

    expect(inBody('[data-test="custom"]')[0]?.textContent).toBe('Rename');
  });

  it('stays closed as a popup until toggled through the exposed method', async () => {
    const menu = mountMenu({ popup: true });

    expect(inBody('[role="menu"]')).toHaveLength(0);

    (menu.vm as unknown as { toggle: (event: Event) => void }).toggle(new MouseEvent('click'));
    await nextTick();

    expect(inBody('[role="menu"]')).toHaveLength(1);
    expect(inBody('[data-pc-name="menu"]')[0]?.className).toContain('absolute');
  });
});
