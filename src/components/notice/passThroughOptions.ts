import type { MessagePassThroughOptions, MessageProps } from 'primevue/message';

type Tone = 'info' | 'warning' | 'danger' | 'success' | 'neutral';

const ROOT_CLASSES = 'box-border w-full rounded-lg border border-solid font-sans';

const PAINT_CLASSES: Record<Tone, string> = {
  info: 'border-notice-info-border bg-notice-info-bg',
  warning: 'border-notice-warning-border bg-notice-warning-bg',
  danger: 'border-notice-danger-border bg-notice-danger-bg',
  success: 'border-notice-success-border bg-notice-success-bg',
  neutral: 'border-notice-neutral-border bg-notice-neutral-bg',
};

const ICON_CLASSES: Record<Tone, string> = {
  info: 'text-notice-info-icon',
  warning: 'text-notice-warning-icon',
  danger: 'text-notice-danger-icon',
  success: 'text-notice-success-icon',
  neutral: 'text-notice-neutral-icon',
};

const SEVERITY_TONES: Record<string, Tone> = {
  info: 'info',
  warn: 'warning',
  error: 'danger',
  success: 'success',
  secondary: 'neutral',
};

function resolveTone(props: MessageProps): Tone {
  return SEVERITY_TONES[props.severity ?? 'info'] ?? 'info';
}

export const TsNoticePassThroughOptions = {
  root: ({ props }) => ({
    class: [ROOT_CLASSES, PAINT_CLASSES[resolveTone(props)]],
  }),

  content: {
    class: 'flex items-start gap-2 p-3',
  },

  icon: ({ props }) => ({
    class: ['shrink-0 text-base leading-4', ICON_CLASSES[resolveTone(props)]],
  }),

  text: {
    class: 'min-w-0 flex-1 text-body-small text-text-primary',
  },

  closeButton: {
    class:
      'ml-auto flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm border-none bg-transparent p-0 text-text-muted transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current',
  },

  closeIcon: {
    class: 'size-3',
  },
} satisfies MessagePassThroughOptions;
