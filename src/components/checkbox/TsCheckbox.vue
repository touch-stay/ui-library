<script setup lang="ts">
  import { TsCheckboxPassThroughOptions } from '@/components/checkbox/passThroughOptions.ts';
  import type { Emits, Props, Slots } from '@/components/checkbox/types.ts';
  import { ForwardedSlot, useForwardedSlots } from '@/components/shared/forwardedSlots.ts';
  import Checkbox from 'primevue/checkbox';

  defineProps</* @vue-ignore */ Props>();
  defineEmits</* @vue-ignore */ Emits>();
  const slots = defineSlots</* @vue-ignore */ Slots>();

  const forwardedSlots = useForwardedSlots(slots);
</script>

<template>
  <Checkbox
    :unstyled="true"
    :pt="TsCheckboxPassThroughOptions"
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
  </Checkbox>
</template>

<style scoped></style>
