import { computed, type ComputedRef, type FunctionalComponent, type VNodeChild } from 'vue';

type SlotScope = Record<string, unknown>;
type SlotRenderer = (scope: SlotScope) => VNodeChild;

type ForwardedSlots = {
  names: ComputedRef<string[]>;
  rendererOf: (name: string) => SlotRenderer;
};

const renderNothing: SlotRenderer = () => null;

function isSlotRenderer(value: unknown): value is SlotRenderer {
  return typeof value === 'function';
}

export function useForwardedSlots(slots: object): ForwardedSlots {
  const renderers = computed(() => new Map<string, unknown>(Object.entries(slots)));

  return {
    names: computed(() => [...renderers.value.keys()]),
    rendererOf: (name) => {
      const renderer = renderers.value.get(name);

      return isSlotRenderer(renderer) ? renderer : renderNothing;
    },
  };
}

export const ForwardedSlot: FunctionalComponent<{ renderer: SlotRenderer; scope?: SlotScope }> = (props) =>
  props.renderer(props.scope ?? {});

ForwardedSlot.props = ['renderer', 'scope'];
