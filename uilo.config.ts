import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'component',
      name: 'UTimePicker',
      slug: 'time-picker',
      siteId: 'kit',
      sitePath: 'components/time-picker',
      category: { 'zh-CN': '表单', 'en-US': 'Form' },
      since: '0.1.0',
      examplesOrder: [
        'BasicDemo',
        'SizesDemo',
        'StatesDemo',
        'RangeDemo',
        'StepDemo',
        'SecondsDemo',
        'LimitsDemo',
        'DisabledOptionsDemo',
        'DefaultTimeDemo',
        'ConfirmDemo',
        'ScrollDemo',
        'SlotsDemo',
        'EventsDemo',
      ],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
