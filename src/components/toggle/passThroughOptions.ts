import type { ToggleSwitchPassThroughOptions } from 'primevue/toggleswitch';

const ROOT_CLASSES = 'relative inline-flex h-5 w-10 shrink-0 align-middle';
const DISABLED_ROOT_CLASSES = 'cursor-not-allowed opacity-40';
const INPUT_CLASSES =
  'peer absolute inset-0 z-10 m-0 size-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed';
const SLIDER_CLASSES =
  'block size-full rounded-full transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-toggle-handle-on';
const HANDLE_CLASSES =
  'absolute top-0.5 flex size-4 items-center justify-center rounded-full transition-all duration-200';
const ON_HANDLE_CLASSES = 'left-5.5 bg-toggle-handle-on text-toggle-tick';
const OFF_HANDLE_CLASSES = 'left-0.5 bg-toggle-handle-off';

export const TsToggleTickAttributes = { class: 'size-2.5' };

export const TsTogglePassThroughOptions = {
  root: ({ context }) => ({
    class: [ROOT_CLASSES, context.disabled && DISABLED_ROOT_CLASSES],
  }),

  input: {
    class: INPUT_CLASSES,
  },

  slider: ({ context }) => ({
    class: [SLIDER_CLASSES, context.checked ? 'bg-toggle-track-on' : 'bg-toggle-track-off'],
  }),

  handle: ({ context }) => ({
    class: [HANDLE_CLASSES, context.checked ? ON_HANDLE_CLASSES : OFF_HANDLE_CLASSES],
  }),
} satisfies ToggleSwitchPassThroughOptions;
