<script setup lang="ts">
  import { TsRadioPassThroughOptions } from '@/components/radio/passThroughOptions.ts';
  import type { Emits, Props, Slots } from '@/components/radio/types.ts';
  import { ForwardedSlot, useForwardedSlots } from '@/components/shared/forwardedSlots.ts';
  import RadioButton from 'primevue/radiobutton';

  defineProps</* @vue-ignore */ Props>();
  defineEmits</* @vue-ignore */ Emits>();
  const slots = defineSlots</* @vue-ignore */ Slots>();

  const forwardedSlots = useForwardedSlots(slots);
</script>

<template>
  <RadioButton
    :unstyled="true"
    :pt="TsRadioPassThroughOptions"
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
  </RadioButton>
</template>

<style scoped></style>
