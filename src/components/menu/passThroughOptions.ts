import type { MenuPassThroughOptions } from 'primevue/menu';

const ROOT_CLASSES =
  'box-border min-w-48 rounded-md border border-solid border-border-default bg-background-elevated font-sans shadow-level-2';
const POPUP_ROOT_CLASSES = 'absolute top-0 left-0 mt-1';
const ROW_PADDING_CLASSES = 'px-menu-item-default-padding-x py-menu-item-default-padding-y';
const FOCUSED_CONTENT_CLASSES = 'bg-menu-item-background-hover text-menu-item-text-hover';
const IDLE_CONTENT_CLASSES =
  'bg-menu-item-background-default text-menu-item-text-default hover:bg-menu-item-background-hover hover:text-menu-item-text-hover';

export const TsMenuPassThroughOptions = {
  root: ({ props }) => ({
    class: [ROOT_CLASSES, props.popup && POPUP_ROOT_CLASSES],
  }),

  list: {
    class: 'm-0 flex list-none flex-col gap-0.5 p-1 outline-none',
  },

  submenuLabel: {
    class: 'px-menu-item-default-padding-x py-1 text-ui-small font-bold text-text-muted',
  },

  separator: {
    class: 'my-1 h-px bg-border-default',
  },

  item: ({ context }) => ({
    class: context.disabled && 'opacity-40',
  }),

  itemContent: ({ context }) => ({
    class: ['rounded-sm transition-colors', context.focused ? FOCUSED_CONTENT_CLASSES : IDLE_CONTENT_CLASSES],
  }),

  itemLink: ({ context }) => ({
    class: [
      `flex items-center gap-menu-item-default-gap text-ui-default text-inherit no-underline ${ROW_PADDING_CLASSES}`,
      context.disabled ? 'cursor-not-allowed' : 'cursor-pointer',
    ],
  }),

  itemIcon: {
    class: 'shrink-0 text-base leading-none',
  },

  itemLabel: {
    class: 'min-w-0 flex-1 truncate',
  },
} satisfies MenuPassThroughOptions;
