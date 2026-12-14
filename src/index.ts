import type { TouchStayUiOptions } from '@/plugin/ui-config';
import { TS_UI_KEY, createLibraryConfig } from '@/plugin/ui-config';
import PrimeVue from 'primevue/config';
import type { App } from 'vue';

import { TsButton } from '@/components/button';
import { TsCheckbox } from '@/components/checkbox';
import { TsInput } from '@/components/input';
import { TsMenu } from '@/components/menu';
import { TsModal } from '@/components/modal';
import { TsNotice } from '@/components/notice';
import { TsRadio } from '@/components/radio';
import { TsSelect } from '@/components/select';
import { TsTag } from '@/components/tag';
import { TsToggle } from '@/components/toggle';
import { TsToolbar } from '@/components/toolbar';

export { useLibraryConfig } from '@/composables/useLibraryConfig';
export type { TouchStayUiOptions };

/**
 * Global component exports
 */
export { TsButton, TsCheckbox, TsInput, TsMenu, TsModal, TsNotice, TsRadio, TsSelect, TsTag, TsToggle, TsToolbar };

/**
 * Plugin for global configuration
 */
export default {
  install(app: App, options: TouchStayUiOptions = {}) {
    const cfg = createLibraryConfig(options);

    if (!app.config.globalProperties.$primevue) {
      app.use(PrimeVue, { unstyled: true });
    }

    app.provide(TS_UI_KEY, cfg);
    app.config.globalProperties.$tsUi = cfg;
  },
};
