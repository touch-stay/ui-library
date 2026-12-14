<script setup lang="ts">
  import TsButton from '@/components/button/TsButton.vue';
  import type { TsButtonSeverity } from '@/components/button/types.ts';
  import TsCheckbox from '@/components/checkbox/TsCheckbox.vue';
  import TsInput from '@/components/input/TsInput.vue';
  import TsMenu from '@/components/menu/TsMenu.vue';
  import TsModal from '@/components/modal/TsModal.vue';
  import TsNotice from '@/components/notice/TsNotice.vue';
  import TsRadio from '@/components/radio/TsRadio.vue';
  import TsSelect from '@/components/select/TsSelect.vue';
  import TsTag from '@/components/tag/TsTag.vue';
  import TsToggle from '@/components/toggle/TsToggle.vue';
  import TsToolbar from '@/components/toolbar/TsToolbar.vue';
  import { ref, useTemplateRef } from 'vue';

  type ButtonRow = { name: string; severity?: TsButtonSeverity; text?: boolean };

  const BUTTON_ROWS: ButtonRow[] = [
    { name: 'primary', severity: 'primary' },
    { name: 'secondary', severity: 'secondary' },
    { name: 'soft', severity: 'soft' },
    { name: 'ghost', text: true },
    { name: 'danger', severity: 'danger' },
  ];

  const BUTTON_SIZES = ['large', undefined, 'small'] as const;
  const ADD_ICON = 'iconify-[material-symbols--add]';

  const CONTROL_SIZES = ['large', undefined, 'small'] as const;
  const LANGUAGES = [
    { name: 'English', code: 'en' },
    { name: 'German', code: 'de' },
    { name: 'Spanish', code: 'es' },
    { name: 'French', code: 'fr' },
    { name: 'Italian', code: 'it' },
  ];

  const email = ref('');
  const filledEmail = ref('john@doe.com');
  const language = ref<string | null>(null);
  const chosenLanguage = ref<string | null>('de');
  const isAccepted = ref(true);
  const isDeclined = ref(false);
  const frequency = ref('weekly');
  const isEnabled = ref(true);
  const isMuted = ref(false);

  const TAG_SEVERITIES = ['secondary', 'info', 'success', 'warn', 'danger', 'contrast'] as const;
  const NOTICE_SEVERITIES = ['info', 'warn', 'error', 'success', 'secondary'] as const;
  const INFO_ICON = 'iconify-[material-symbols--info-outline]';
  const MENU_ITEMS = [
    { label: 'Rename', icon: 'iconify-[material-symbols--edit-outline]' },
    { label: 'Duplicate', icon: 'iconify-[material-symbols--content-copy-outline]' },
    { separator: true },
    { label: 'Delete', icon: 'iconify-[material-symbols--delete-outline]', disabled: true },
  ];

  const isModalOpen = ref(false);
  const popupMenu = useTemplateRef<InstanceType<typeof TsMenu>>('popupMenu');

  function togglePopupMenu(event: Event): void {
    popupMenu.value?.toggle(event);
  }
</script>

<template>
  <div class="flex h-screen flex-col">
    <ts-toolbar class="bg-background-surface-inverted text-text-primary-inverted shrink-0">
      <template #center>Touch Stay's Playground</template>
    </ts-toolbar>

    <main class="bg-background-canvas text-text-primary flex-1 overflow-y-auto p-6">
      <h2 class="text-heading-h1 mb-4 font-bold">TsButton</h2>

      <table class="border-separate border-spacing-x-4 border-spacing-y-3">
        <thead>
          <tr class="text-ui-small text-text-muted text-left">
            <th>variant</th>
            <th
              v-for="size in BUTTON_SIZES"
              :key="size ?? 'medium'"
            >
              {{ size ?? 'medium' }}
            </th>
            <th>icon only</th>
            <th>disabled</th>
            <th>loading</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="row in BUTTON_ROWS"
            :key="row.name"
          >
            <td class="text-ui-default">{{ row.name }}</td>
            <td
              v-for="size in BUTTON_SIZES"
              :key="size ?? 'medium'"
            >
              <ts-button
                label="Button"
                :icon="ADD_ICON"
                :severity="row.severity"
                :text="row.text"
                :size="size"
              />
            </td>
            <td>
              <ts-button
                :icon="ADD_ICON"
                :severity="row.severity"
                :text="row.text"
                aria-label="Add"
              />
            </td>
            <td>
              <ts-button
                label="Button"
                :icon="ADD_ICON"
                :severity="row.severity"
                :text="row.text"
                disabled
              />
            </td>
            <td>
              <ts-button
                label="Button"
                :severity="row.severity"
                :text="row.text"
                loading
              />
            </td>
          </tr>
        </tbody>
      </table>

      <h2 class="text-heading-h1 mt-10 mb-4 font-bold">TsInput</h2>
      <div class="grid max-w-4xl grid-cols-3 gap-4">
        <ts-input
          v-for="size in CONTROL_SIZES"
          :key="size ?? 'medium'"
          v-model="email"
          :size="size"
          :aria-label="`Email, ${size ?? 'medium'}`"
          placeholder="e.g. john@doe.com"
          fluid
        />
        <ts-input
          v-model="filledEmail"
          aria-label="Filled email"
          fluid
        />
        <ts-input
          v-model="filledEmail"
          aria-label="Disabled email"
          disabled
          fluid
        />
        <ts-input
          v-model="filledEmail"
          aria-label="Invalid email"
          invalid
          fluid
        />
      </div>

      <h2 class="text-heading-h1 mt-10 mb-4 font-bold">TsSelect</h2>
      <div class="grid max-w-4xl grid-cols-3 gap-4">
        <ts-select
          v-for="size in CONTROL_SIZES"
          :key="size ?? 'medium'"
          v-model="language"
          :options="LANGUAGES"
          :size="size"
          :aria-label="`Language, ${size ?? 'medium'}`"
          option-label="name"
          option-value="code"
          placeholder="Language"
          fluid
        />
        <ts-select
          v-model="chosenLanguage"
          :options="LANGUAGES"
          aria-label="Language with filter"
          option-label="name"
          option-value="code"
          filter
          show-clear
          fluid
        />
        <ts-select
          v-model="chosenLanguage"
          :options="LANGUAGES"
          aria-label="Disabled language"
          option-label="name"
          option-value="code"
          disabled
          fluid
        />
        <ts-select
          v-model="language"
          :options="LANGUAGES"
          aria-label="Invalid language"
          option-label="name"
          option-value="code"
          placeholder="Language"
          invalid
          fluid
        />
      </div>

      <h2 class="text-heading-h1 mt-10 mb-4 font-bold">TsCheckbox, TsRadio, TsToggle</h2>
      <div class="text-ui-default flex flex-wrap items-center gap-6">
        <label
          v-for="size in CONTROL_SIZES"
          :key="`checkbox-${size ?? 'medium'}`"
          class="flex items-center gap-2"
        >
          <ts-checkbox
            v-model="isAccepted"
            :size="size"
            binary
          />
          {{ size ?? 'medium' }}
        </label>
        <label class="flex items-center gap-2">
          <ts-checkbox
            v-model="isDeclined"
            binary
          />
          unchecked
        </label>
        <label class="flex items-center gap-2">
          <ts-checkbox
            v-model="isDeclined"
            indeterminate
            binary
          />
          indeterminate
        </label>
        <label class="flex items-center gap-2">
          <ts-checkbox
            v-model="isAccepted"
            binary
            disabled
          />
          disabled
        </label>
      </div>

      <div class="text-ui-default mt-4 flex flex-wrap items-center gap-6">
        <label
          v-for="option in ['daily', 'weekly', 'monthly']"
          :key="option"
          class="flex items-center gap-2"
        >
          <ts-radio
            v-model="frequency"
            :value="option"
            name="frequency"
          />
          {{ option }}
        </label>
        <label
          v-for="size in ['large', 'small']"
          :key="`radio-${size}`"
          class="flex items-center gap-2"
        >
          <ts-radio
            v-model="frequency"
            :size="size"
            value="weekly"
            :name="`frequency-${size}`"
          />
          {{ size }}
        </label>
        <label class="flex items-center gap-2">
          <ts-radio
            v-model="frequency"
            value="weekly"
            name="frequency-disabled"
            disabled
          />
          disabled
        </label>
      </div>

      <div class="text-ui-default mt-4 flex flex-wrap items-center gap-6">
        <label class="flex items-center gap-2">
          <ts-toggle v-model="isEnabled" />
          on
        </label>
        <label class="flex items-center gap-2">
          <ts-toggle v-model="isMuted" />
          off
        </label>
        <label class="flex items-center gap-2">
          <ts-toggle
            v-model="isEnabled"
            disabled
          />
          disabled
        </label>
      </div>

      <h2 class="text-heading-h1 mt-10 mb-4 font-bold">TsTag</h2>
      <div class="flex flex-wrap items-center gap-3">
        <ts-tag
          v-for="severity in TAG_SEVERITIES"
          :key="severity"
          :severity="severity"
          :value="severity"
        />
        <ts-tag
          v-for="severity in TAG_SEVERITIES"
          :key="`rounded-${severity}`"
          :severity="severity"
          :value="severity"
          rounded
        />
      </div>

      <h2 class="text-heading-h1 mt-10 mb-4 font-bold">TsNotice</h2>
      <div class="flex max-w-144 flex-col gap-3">
        <ts-notice
          v-for="severity in NOTICE_SEVERITIES"
          :key="severity"
          :severity="severity"
          :icon="INFO_ICON"
          closable
        >
          This is a {{ severity }} notice with a short explanation.
        </ts-notice>
      </div>

      <h2 class="text-heading-h1 mt-10 mb-4 font-bold">TsModal and TsMenu</h2>
      <div class="flex flex-wrap items-start gap-6 pb-10">
        <ts-button
          label="Open modal"
          @click="isModalOpen = true"
        />
        <ts-button
          label="Open popup menu"
          severity="soft"
          aria-haspopup="true"
          @click="togglePopupMenu"
        />
        <ts-menu
          ref="popupMenu"
          :model="MENU_ITEMS"
          popup
        />
        <ts-menu :model="MENU_ITEMS" />
      </div>

      <ts-modal
        v-model:visible="isModalOpen"
        header="Edit guidebook"
        modal
        dismissable-mask
      >
        <p class="m-0">Changes are saved to the guidebook and become visible to guests straight away.</p>
        <template #footer>
          <ts-button
            label="Cancel"
            severity="soft"
            @click="isModalOpen = false"
          />
          <ts-button
            label="Save"
            @click="isModalOpen = false"
          />
        </template>
      </ts-modal>
    </main>

    <ts-toolbar class="bg-background-surface-inverted text-text-primary-inverted shrink-0">
      <template #center>
        {{ `Copyright © ${new Date().getFullYear()} Touch Stay` }}
      </template>
    </ts-toolbar>
  </div>
</template>

<style scoped></style>
