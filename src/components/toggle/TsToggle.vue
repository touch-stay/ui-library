<script setup lang="ts">
  import { TsTogglePassThroughOptions, TsToggleTickAttributes } from '@/components/toggle/passThroughOptions.ts';
  import type { Emits, Props, Slots } from '@/components/toggle/types.ts';
  import ToggleSwitch from 'primevue/toggleswitch';

  defineProps</* @vue-ignore */ Props>();
  defineEmits</* @vue-ignore */ Emits>();
  defineSlots</* @vue-ignore */ Slots>();
</script>

<template>
  <ToggleSwitch
    :unstyled="true"
    :pt="TsTogglePassThroughOptions"
  >
    <template #handle="slotProps">
      <slot
        name="handle"
        v-bind="slotProps"
      >
        <svg
          v-if="slotProps.checked"
          data-test="ts-toggle-tick"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          v-bind="TsToggleTickAttributes"
        >
          <path
            d="M2 6.5L5 9.5L10 3.5"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </slot>
    </template>
  </ToggleSwitch>
</template>

<style scoped></style>
