import TouchStayUi from '@/index';
import PrimeVue from 'primevue/config';
import { describe, expect, it } from 'vitest';
import { createApp, h } from 'vue';

function createEmptyApp() {
  return createApp({ render: () => h('div') });
}

describe('TouchStayUi plugin', () => {
  it('installs PrimeVue in unstyled mode when the app has not installed it', () => {
    const app = createEmptyApp();

    app.use(TouchStayUi);

    expect(app.config.globalProperties.$primevue.config.unstyled).toBe(true);
  });

  it('keeps the PrimeVue configuration the app installed itself', () => {
    const app = createEmptyApp();
    app.use(PrimeVue, { ripple: true });
    const installedByApp = app.config.globalProperties.$primevue;

    app.use(TouchStayUi);

    expect(app.config.globalProperties.$primevue).toBe(installedByApp);
    expect(app.config.globalProperties.$primevue.config.ripple).toBe(true);
  });

  it('exposes the resolved library configuration', () => {
    const app = createEmptyApp();

    app.use(TouchStayUi, { theme: { primary: '#000000' } });

    expect(app.config.globalProperties.$tsUi.theme.primary).toBe('#000000');
  });
});
