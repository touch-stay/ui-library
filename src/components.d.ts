import type { TsButton } from './components/button';
import type { TsCheckbox } from './components/checkbox';
import type { TsInput } from './components/input';
import type { TsMenu } from './components/menu';
import type { TsModal } from './components/modal';
import type { TsNotice } from './components/notice';
import type { TsRadio } from './components/radio';
import type { TsSelect } from './components/select';
import type { TsTag } from './components/tag';
import type { TsToggle } from './components/toggle';
import type { TsToolbar } from './components/toolbar';

declare module 'vue' {
  export interface GlobalComponents {
    TsButton: typeof TsButton;
    TsCheckbox: typeof TsCheckbox;
    TsInput: typeof TsInput;
    TsMenu: typeof TsMenu;
    TsModal: typeof TsModal;
    TsNotice: typeof TsNotice;
    TsRadio: typeof TsRadio;
    TsSelect: typeof TsSelect;
    TsTag: typeof TsTag;
    TsToggle: typeof TsToggle;
    TsToolbar: typeof TsToolbar;
  }
}
export {};
