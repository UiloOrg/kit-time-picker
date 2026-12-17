import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import ConfirmDemo from '../../examples/ConfirmDemo.vue';
import DefaultTimeDemo from '../../examples/DefaultTimeDemo.vue';
import DisabledOptionsDemo from '../../examples/DisabledOptionsDemo.vue';
import EventsDemo from '../../examples/EventsDemo.vue';
import LimitsDemo from '../../examples/LimitsDemo.vue';
import RangeDemo from '../../examples/RangeDemo.vue';
import ScrollDemo from '../../examples/ScrollDemo.vue';
import SecondsDemo from '../../examples/SecondsDemo.vue';
import SizesDemo from '../../examples/SizesDemo.vue';
import SlotsDemo from '../../examples/SlotsDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';
import StepDemo from '../../examples/StepDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

const demos = {
  basic: BasicDemo,
  step: StepDemo,
  confirm: ConfirmDemo,
  defaultTime: DefaultTimeDemo,
  disabled: DisabledOptionsDemo,
  events: EventsDemo,
  limits: LimitsDemo,
  range: RangeDemo,
  scroll: ScrollDemo,
  seconds: SecondsDemo,
  sizes: SizesDemo,
  slots: SlotsDemo,
  states: StatesDemo,
  coverage: CoverageDemo,
} as const;

const key = new URLSearchParams(window.location.search).get('demo') ?? 'basic';
const component = demos[key as keyof typeof demos] ?? BasicDemo;

createApp(component).mount('#app');
