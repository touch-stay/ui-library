import type { InputTextPassThroughOptions, InputTextProps } from 'primevue/inputtext';

type Size = 'small' | 'medium' | 'large';

const BASE_CLASSES =
  'box-border min-w-0 appearance-none rounded-md border border-solid font-sans outline-none transition-colors placeholder:text-input-text-placeholder';

const SIZE_CLASSES: Record<Size, string> = {
  small: 'h-6 px-input-small-padding-x py-input-small-padding-y text-ui-small',
  medium: 'h-input-medium-height px-input-medium-padding-x py-input-medium-padding-y text-ui-default',
  large: 'h-input-large-height px-input-large-padding-x py-input-large-padding-y text-ui-default',
};

const ENABLED_CLASSES = 'bg-input-background-default text-input-text-value focus:border-input-border-active';
const DISABLED_CLASSES =
  'cursor-not-allowed border-input-border-disabled bg-input-background-disabled text-input-text-value';

function resolveSize(props: InputTextProps): Size {
  if (props.size === 'small') return 'small';
  if (props.size === 'large') return 'large';

  return 'medium';
}

function resolveStateClasses(isDisabled: boolean, isInvalid: boolean): string {
  if (isDisabled) return DISABLED_CLASSES;
  if (isInvalid) return `${ENABLED_CLASSES} border-input-border-error`;

  return `${ENABLED_CLASSES} border-input-border-default`;
}

export const TsInputPassThroughOptions = {
  root: ({ props, context }) => ({
    class: [
      BASE_CLASSES,
      SIZE_CLASSES[resolveSize(props)],
      resolveStateClasses(context.disabled, Boolean(props.invalid)),
      props.fluid && 'w-full',
    ],
  }),
} satisfies InputTextPassThroughOptions;
