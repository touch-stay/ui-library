import '@/dev/internal-styles.css';

import App from '@/dev/App.vue';
import TouchStayUi from '@/index';
import { createApp } from 'vue';

const app = createApp(App);

app.use(TouchStayUi);

app.mount('#app');
