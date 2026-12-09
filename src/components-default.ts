import type { Emits as UTimePickerEmits, Props as UTimePickerProps } from './UTimePicker.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UTimePicker?: UiloComponentDefault<UTimePickerProps, UTimePickerEmits, object>;
  }
}
