import { h } from 'vue';
export const RouterLink = (props, { slots }) => h('a', { href: 'https://space-twin.vercel.app' + props.to }, slots.default?.());
RouterLink.props = ['to'];
