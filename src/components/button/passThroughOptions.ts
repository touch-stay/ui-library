import type { ButtonPassThroughOptions, ButtonProps } from 'primevue/button';

type Variant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger';
type Size = 'small' | 'medium' | 'large';

const BASE_CLASSES =
  'relative inline-flex cursor-pointer items-center justify-center rounded-sm border-none font-sans whitespace-nowrap transition duration-300 ease-in-out enabled:hover:shadow-button-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current';

const ENABLED_CLASSES: Record<Variant, string> = {
  primary:
    'bg-button-primary-bg-default text-button-primary-fg-default enabled:hover:bg-button-primary-bg-hover enabled:hover:text-button-primary-fg-hover enabled:active:bg-button-primary-bg-active enabled:active:text-button-primary-fg-active enabled:active:ring enabled:active:ring-inset enabled:active:ring-button-primary-stroke-active',
  secondary:
    'bg-button-secondary-bg-default text-button-secondary-fg-default enabled:hover:bg-button-secondary-bg-hover enabled:hover:text-button-secondary-fg-hover enabled:active:bg-button-secondary-bg-active enabled:active:text-button-secondary-fg-active enabled:active:ring enabled:active:ring-inset enabled:active:ring-button-secondary-stroke-active',
  soft: 'bg-button-soft-bg-default text-button-soft-fg-default enabled:hover:bg-button-soft-bg-hover enabled:hover:text-button-soft-fg-hover enabled:active:bg-button-soft-bg-active enabled:active:text-button-soft-fg-active enabled:active:ring enabled:active:ring-inset enabled:active:ring-button-soft-stroke-active',
  ghost:
    'bg-button-ghost-bg-default text-button-ghost-fg-default enabled:hover:bg-button-ghost-bg-hover enabled:hover:text-button-ghost-fg-hover enabled:active:bg-button-ghost-bg-active enabled:active:text-button-ghost-fg-active enabled:active:ring enabled:active:ring-inset enabled:active:ring-button-ghost-stroke-active',
  danger:
    'bg-button-danger-bg-default text-button-danger-fg-default enabled:hover:bg-button-danger-bg-hover enabled:hover:text-button-danger-fg-hover enabled:active:bg-button-danger-bg-active enabled:active:text-button-danger-fg-active enabled:active:ring enabled:active:ring-inset enabled:active:ring-button-danger-stroke-active',
};

const GHOST_ICON_ONLY_CLASSES =
  'bg-button-ghost-bg-default text-button-ghost-fg-default-icon enabled:hover:bg-button-ghost-bg-hover enabled:hover:text-button-ghost-fg-hover enabled:active:bg-button-ghost-bg-active enabled:active:text-button-ghost-fg-active enabled:active:ring enabled:active:ring-inset enabled:active:ring-button-ghost-stroke-active';

const DISABLED_CLASSES: Record<Variant, string> = {
  primary: 'bg-button-primary-bg-disabled text-button-primary-fg-disabled',
  secondary: 'bg-button-secondary-bg-disabled text-button-secondary-fg-disabled',
  soft: 'bg-button-soft-bg-disabled text-button-soft-fg-disabled',
  ghost: 'bg-button-ghost-bg-disabled text-button-ghost-fg-disabled',
  danger: 'bg-button-danger-bg-disabled text-button-danger-fg-disabled',
};

const DISABLED_STATE_CLASSES = 'cursor-not-allowed opacity-40';
const LOADING_STATE_CLASSES = 'cursor-progress';

const SIZE_CLASSES: Record<Size, string> = {
  small: 'min-h-6 text-ui-small font-normal gap-button-small-gap py-button-small-padding-y',
  medium: 'min-h-8 text-ui-default font-bold gap-button-medium-gap py-button-medium-padding-y',
  large: 'min-h-10 text-ui-default font-bold gap-button-large-gap py-button-large-padding-y',
};

const PADDING_X_CLASSES: Record<Size, string> = {
  small: 'px-button-small-padding-x',
  medium: 'px-button-medium-padding-x',
  large: 'px-button-large-padding-x',
};

const ICON_ONLY_CLASSES = 'aspect-square px-0';

const SEVERITY_VARIANTS: Record<string, Variant> = {
  primary: 'primary',
  secondary: 'secondary',
  soft: 'soft',
  danger: 'danger',
};

function resolveVariant(props: ButtonProps): Variant {
  if (props.text || props.variant === 'text') return 'ghost';

  return SEVERITY_VARIANTS[props.severity ?? 'primary'] ?? 'primary';
}

function resolveSize(props: ButtonProps): Size {
  if (props.size === 'small') return 'small';
  if (props.size === 'large') return 'large';

  return 'medium';
}

function resolvePaintClasses(variant: Variant, isIconOnly: boolean, looksDisabled: boolean): string {
  if (looksDisabled) return `${DISABLED_CLASSES[variant]} ${DISABLED_STATE_CLASSES}`;
  if (variant === 'ghost' && isIconOnly) return GHOST_ICON_ONLY_CLASSES;

  return ENABLED_CLASSES[variant];
}

export const TsButtonPassThroughOptions = {
  root: ({ props, context }) => {
    const variant = resolveVariant(props);
    const size = resolveSize(props);
    const isIconOnly = Boolean(props.icon) && !props.label;
    const isLoading = Boolean(props.loading);
    const looksDisabled = context.disabled && !isLoading;

    return {
      class: [
        BASE_CLASSES,
        SIZE_CLASSES[size],
        isIconOnly ? ICON_ONLY_CLASSES : PADDING_X_CLASSES[size],
        resolvePaintClasses(variant, isIconOnly, looksDisabled),
        isLoading && LOADING_STATE_CLASSES,
        props.fluid && 'w-full',
      ],
    };
  },

  label: {
    class: 'min-w-0',
  },

  icon: {
    class: 'shrink-0 leading-none',
  },

  loadingIcon: {
    class: 'shrink-0 animate-spin',
  },
} satisfies ButtonPassThroughOptions;
