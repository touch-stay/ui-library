<script setup lang="ts">
  import { TsModalPassThroughOptions } from '@/components/modal/passThroughOptions.ts';
  import type { Emits, Props, Slots } from '@/components/modal/types.ts';
  import { ForwardedSlot, useForwardedSlots } from '@/components/shared/forwardedSlots.ts';
  import Dialog from 'primevue/dialog';

  defineProps</* @vue-ignore */ Props>();
  defineEmits</* @vue-ignore */ Emits>();
  const slots = defineSlots</* @vue-ignore */ Slots>();

  const forwardedSlots = useForwardedSlots(slots);
</script>

<template>
  <Dialog
    :unstyled="true"
    :pt="TsModalPassThroughOptions"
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
  </Dialog>
</template>

<style scoped></style>
