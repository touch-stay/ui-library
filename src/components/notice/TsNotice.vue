<script setup lang="ts">
  import { TsNoticePassThroughOptions } from '@/components/notice/passThroughOptions.ts';
  import type { Emits, Props, Slots } from '@/components/notice/types.ts';
  import { ForwardedSlot, useForwardedSlots } from '@/components/shared/forwardedSlots.ts';
  import Message from 'primevue/message';

  defineProps</* @vue-ignore */ Props>();
  defineEmits</* @vue-ignore */ Emits>();
  const slots = defineSlots</* @vue-ignore */ Slots>();

  const forwardedSlots = useForwardedSlots(slots);
</script>

<template>
  <Message
    :unstyled="true"
    :pt="TsNoticePassThroughOptions"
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
  </Message>
</template>

<style scoped></style>
