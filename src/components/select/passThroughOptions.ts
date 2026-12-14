import type { SelectPassThroughOptions, SelectProps } from 'primevue/select';

type Size = 'small' | 'medium' | 'large';

const ROOT_CLASSES =
  'relative box-border inline-flex items-center rounded-md border border-solid font-sans transition-colors';

const ROOT_SIZE_CLASSES: Record<Size, string> = {
  small: 'h-6 gap-input-small-gap px-input-small-padding-x',
  medium: 'h-input-medium-height gap-input-medium-gap px-input-medium-padding-x',
  large: 'h-input-large-height gap-input-large-gap px-input-large-padding-x',
};

const LABEL_SIZE_CLASSES: Record<Size, string> = {
  small: 'text-ui-small',
  medium: 'text-ui-default',
  large: 'text-ui-default',
};

const ENABLED_ROOT_CLASSES = 'cursor-pointer bg-input-background-default';
const DISABLED_ROOT_CLASSES = 'cursor-not-allowed border-input-border-disabled bg-input-background-disabled';
const ICON_CLASSES = 'size-4 shrink-0 text-input-icon-default';
const ROW_PADDING_CLASSES = 'px-menu-item-default-padding-x py-menu-item-default-padding-y';
const OPTION_CLASSES = `flex items-center gap-menu-item-default-gap rounded-sm text-ui-default transition-colors ${ROW_PADDING_CLASSES}`;
const FILTER_CLASSES =
  'box-border h-input-medium-height w-full rounded-md border border-solid border-input-border-default bg-input-background-default px-input-small-padding-x font-sans text-ui-default text-input-text-value outline-none placeholder:text-input-text-placeholder focus:border-input-border-active';

function resolveSize(props: SelectProps): Size {
  if (props.size === 'small') return 'small';
  if (props.size === 'large') return 'large';

  return 'medium';
}

function resolveRootStateClasses(props: SelectProps, isActive: boolean): string {
  if (props.disabled) return DISABLED_ROOT_CLASSES;
  if (props.invalid) return `${ENABLED_ROOT_CLASSES} border-input-border-error`;
  if (isActive) return `${ENABLED_ROOT_CLASSES} border-input-border-active`;

  return `${ENABLED_ROOT_CLASSES} border-input-border-default`;
}

function hasSelection(props: SelectProps): boolean {
  return props.modelValue !== null && props.modelValue !== undefined && props.modelValue !== '';
}

function resolveOptionStateClasses(isSelected: boolean, isFocused: boolean, isDisabled: boolean): string {
  if (isDisabled) return 'cursor-not-allowed bg-menu-item-background-default text-menu-item-text-default opacity-40';
  if (isSelected) return 'cursor-pointer bg-menu-item-background-active font-bold text-menu-item-text-active';
  if (isFocused) return 'cursor-pointer bg-menu-item-background-hover text-menu-item-text-hover';

  return 'cursor-pointer bg-menu-item-background-default text-menu-item-text-default hover:bg-menu-item-background-hover hover:text-menu-item-text-hover';
}

export const TsSelectPassThroughOptions = {
  root: ({ props, state }) => ({
    class: [
      ROOT_CLASSES,
      ROOT_SIZE_CLASSES[resolveSize(props)],
      resolveRootStateClasses(props, state.focused || state.overlayVisible),
      props.fluid && 'flex w-full',
    ],
  }),

  label: ({ props }) => ({
    class: [
      'min-w-0 flex-1 truncate outline-none',
      LABEL_SIZE_CLASSES[resolveSize(props)],
      hasSelection(props) ? 'text-input-text-value' : 'text-input-text-placeholder',
    ],
  }),

  dropdown: {
    class: 'flex shrink-0 items-center justify-center',
  },

  dropdownIcon: {
    class: ICON_CLASSES,
  },

  clearIcon: {
    class: `${ICON_CLASSES} cursor-pointer`,
  },

  loadingIcon: {
    class: `${ICON_CLASSES} animate-spin`,
  },

  overlay: {
    class:
      'absolute top-0 left-0 mt-1 box-border rounded-md border border-solid border-border-default bg-background-elevated font-sans shadow-level-2',
  },

  header: {
    class: 'border-0 border-b border-solid border-border-default p-2',
  },

  pcFilterContainer: {
    root: { class: 'relative' },
  },

  pcFilter: {
    root: { class: FILTER_CLASSES },
  },

  pcFilterIconContainer: {
    root: { class: 'absolute top-1/2 right-2 flex -translate-y-1/2 text-input-icon-default' },
  },

  listContainer: {
    class: 'overflow-auto',
  },

  list: {
    class: 'm-0 flex list-none flex-col gap-0.5 p-1',
  },

  optionGroupLabel: {
    class: 'px-menu-item-default-padding-x py-1 text-ui-small font-bold text-text-muted',
  },

  option: ({ context }) => ({
    class: [OPTION_CLASSES, resolveOptionStateClasses(context.selected, context.focused, context.disabled)],
  }),

  emptyMessage: {
    class: `text-ui-default text-text-muted ${ROW_PADDING_CLASSES}`,
  },
} satisfies SelectPassThroughOptions;
