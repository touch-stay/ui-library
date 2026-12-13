import type { DialogPassThroughOptions } from 'primevue/dialog';

const MASK_CLASSES = 'fixed inset-0 box-border flex items-center justify-center p-4';
const MODAL_MASK_CLASSES = 'bg-background-surface-inverted/50';
const NON_MODAL_MASK_CLASSES = 'pointer-events-none';
const DIVIDER_CLASSES = 'border-0 border-solid border-border-default';
const HEADER_BUTTON_CLASSES =
  'flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-sm border-none bg-button-ghost-bg-default text-button-ghost-fg-default-icon transition-colors hover:bg-button-ghost-bg-hover hover:text-button-ghost-fg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current';

export const TsModalPassThroughOptions = {
  mask: ({ props }) => ({
    class: [MASK_CLASSES, props.modal ? MODAL_MASK_CLASSES : NON_MODAL_MASK_CLASSES],
  }),

  root: {
    class:
      'pointer-events-auto box-border flex max-h-full w-full max-w-136 flex-col overflow-hidden rounded-lg bg-background-elevated font-sans text-text-primary shadow-level-4',
  },

  header: {
    class: `flex shrink-0 items-center justify-between gap-4 border-b px-4 py-5 ${DIVIDER_CLASSES}`,
  },

  title: {
    class: 'm-0 min-w-0 truncate text-heading-h1 font-bold text-text-primary',
  },

  headerActions: {
    class: 'flex shrink-0 items-center gap-2',
  },

  pcMaximizeButton: {
    root: { class: HEADER_BUTTON_CLASSES },
  },

  pcCloseButton: {
    root: { class: HEADER_BUTTON_CLASSES },
  },

  content: {
    class: 'min-h-0 flex-1 overflow-y-auto p-4 text-body-default',
  },

  footer: {
    class: `flex shrink-0 items-center justify-end gap-4 border-t p-4 ${DIVIDER_CLASSES}`,
  },
} satisfies DialogPassThroughOptions;
