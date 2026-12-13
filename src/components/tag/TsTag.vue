<script setup lang="ts">
  import { ForwardedSlot, useForwardedSlots } from '@/components/shared/forwardedSlots.ts';
  import { TsTagPassThroughOptions } from '@/components/tag/passThroughOptions.ts';
  import type { Emits, Props, Slots } from '@/components/tag/types.ts';
  import Tag from 'primevue/tag';

  defineProps</* @vue-ignore */ Props>();
  defineEmits</* @vue-ignore */ Emits>();
  const slots = defineSlots</* @vue-ignore */ Slots>();

  const forwardedSlots = useForwardedSlots(slots);
</script>

<template>
  <Tag
    :unstyled="true"
    :pt="TsTagPassThroughOptions"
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
  </Tag>
</template>

<style scoped></style>
