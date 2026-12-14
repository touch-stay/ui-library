<script setup lang="ts">
  import { TsInputPassThroughOptions } from '@/components/input/passThroughOptions.ts';
  import type { Emits, Props, Slots } from '@/components/input/types.ts';
  import InputText from 'primevue/inputtext';

  defineProps</* @vue-ignore */ Props>();
  defineEmits</* @vue-ignore */ Emits>();
  defineSlots</* @vue-ignore */ Slots>();
</script>

<template>
  <InputText
    :unstyled="true"
    :pt="TsInputPassThroughOptions"
  />
</template>

<style scoped></style>
