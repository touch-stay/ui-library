import type { CheckboxPassThroughOptions, CheckboxProps } from 'primevue/checkbox';

type Size = 'small' | 'medium' | 'large';

const ROOT_CLASSES = 'relative inline-flex shrink-0 align-middle';
const DISABLED_ROOT_CLASSES = 'cursor-not-allowed opacity-64';
const INPUT_CLASSES =
  'peer absolute inset-0 z-10 m-0 size-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed';
const BOX_CLASSES =
  'box-border flex size-full items-center justify-center rounded-sm border border-solid transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-checkbox-background-checked';
const ACTIVE_BOX_CLASSES = 'border-checkbox-background-checked bg-checkbox-background-checked';
const IDLE_BOX_CLASSES = 'border-checkbox-border-default bg-checkbox-background-unchecked';
const INVALID_BOX_CLASSES = 'border-border-error bg-checkbox-background-unchecked';

const BOX_SIZE_CLASSES: Record<Size, string> = { small: 'size-3', medium: 'size-4', large: 'size-5' };
const ICON_SIZE_CLASSES: Record<Size, string> = { small: 'size-2', medium: 'size-2.5', large: 'size-3' };

function resolveSize(props: CheckboxProps): Size {
  if (props.size === 'small') return 'small';
  if (props.size === 'large') return 'large';

  return 'medium';
}

function resolveBoxClasses(isActive: boolean, isInvalid: boolean): string {
  if (isActive) return ACTIVE_BOX_CLASSES;
  if (isInvalid) return INVALID_BOX_CLASSES;

  return IDLE_BOX_CLASSES;
}

export const TsCheckboxPassThroughOptions = {
  root: ({ props, context }) => ({
    class: [ROOT_CLASSES, BOX_SIZE_CLASSES[resolveSize(props)], context.disabled && DISABLED_ROOT_CLASSES],
  }),

  input: {
    class: INPUT_CLASSES,
  },

  box: ({ props, context }) => ({
    class: [BOX_CLASSES, resolveBoxClasses(context.checked || context.indeterminate, Boolean(props.invalid))],
  }),

  icon: ({ props, context }) => ({
    class: [
      ICON_SIZE_CLASSES[resolveSize(props)],
      context.disabled ? 'text-checkbox-tick-disabled' : 'text-checkbox-tick-default',
    ],
  }),
} satisfies CheckboxPassThroughOptions;
