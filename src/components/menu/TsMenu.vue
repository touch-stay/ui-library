<script setup lang="ts">
  import { TsMenuPassThroughOptions } from '@/components/menu/passThroughOptions.ts';
  import type { Emits, Props, Slots } from '@/components/menu/types.ts';
  import { ForwardedSlot, useForwardedSlots } from '@/components/shared/forwardedSlots.ts';
  import Menu from 'primevue/menu';
  import { useTemplateRef } from 'vue';

  defineProps</* @vue-ignore */ Props>();
  defineEmits</* @vue-ignore */ Emits>();
  const slots = defineSlots</* @vue-ignore */ Slots>();

  const forwardedSlots = useForwardedSlots(slots);

  const menu = useTemplateRef<InstanceType<typeof Menu>>('menu');

  function toggle(event: Event, target?: HTMLElement): void {
    menu.value?.toggle(event, target);
  }

  function show(event: Event, target?: HTMLElement): void {
    menu.value?.show(event, target);
  }

  function hide(): void {
    menu.value?.hide();
  }

  defineExpose({ toggle, show, hide });
</script>

<template>
  <Menu
    ref="menu"
    :unstyled="true"
    :pt="TsMenuPassThroughOptions"
  >
    <template
      v-for="name in forwardedSlots.names.value"
      :key="name"
      #[name]="slotProps"
    >
      <ForwardedSlot
        :renderer="forwardedSlots.rendererOf(name)"
        :scope="slotProps"
      />
    </template>
  </Menu>
</template>

<style scoped></style>
