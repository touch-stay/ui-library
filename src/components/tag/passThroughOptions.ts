import type { TagPassThroughOptions } from 'primevue/tag';

const ROOT_CLASSES = 'inline-flex max-w-full min-w-0 items-center gap-1 px-2 py-1 font-sans text-ui-small font-bold';

const NEUTRAL_CLASSES = 'bg-badge-neutral-bg text-badge-neutral-fg';

const SEVERITY_CLASSES: Record<string, string> = {
  secondary: NEUTRAL_CLASSES,
  info: 'bg-badge-info-bg text-badge-info-fg',
  success: 'bg-badge-success-bg text-badge-success-fg',
  warn: 'bg-badge-warning-bg text-badge-warning-fg',
  danger: 'bg-badge-error-bg text-badge-error-fg',
  contrast: 'bg-background-surface-inverted text-text-primary-inverted',
};

export const TsTagPassThroughOptions = {
  root: ({ props }) => ({
    class: [
      ROOT_CLASSES,
      SEVERITY_CLASSES[props.severity ?? 'secondary'] ?? NEUTRAL_CLASSES,
      props.rounded ? 'rounded-full' : 'rounded-sm',
    ],
  }),

  icon: {
    class: 'shrink-0 leading-none',
  },

  label: {
    class: 'min-w-0 truncate',
  },
} satisfies TagPassThroughOptions;
