<script setup lang="ts">
  import { TsSelectPassThroughOptions } from '@/components/select/passThroughOptions.ts';
  import type { Emits, Props, Slots } from '@/components/select/types.ts';
  import { ForwardedSlot, useForwardedSlots } from '@/components/shared/forwardedSlots.ts';
  import Select from 'primevue/select';

  defineProps</* @vue-ignore */ Props>();
  defineEmits</* @vue-ignore */ Emits>();
  const slots = defineSlots</* @vue-ignore */ Slots>();

  const forwardedSlots = useForwardedSlots(slots);
</script>

<template>
  <Select
    :unstyled="true"
    :pt="TsSelectPassThroughOptions"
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
  </Select>
</template>

<style scoped></style>
