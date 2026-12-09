import '../../../../commons/tokens/src/styles/tokens.css';
import { createApp } from 'vue';

import BasicDemo from '../../examples/BasicDemo.vue';
import StepDemo from '../../examples/StepDemo.vue';

const demo = new URLSearchParams(window.location.search).get('demo');
createApp(demo === 'step' ? StepDemo : BasicDemo).mount('#app');
