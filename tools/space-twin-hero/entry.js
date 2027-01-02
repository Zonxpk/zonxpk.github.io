import { createApp } from 'vue';
import PlanHunt from '@twin/components/PlanHunt.vue';
import sample from '@twin/demo/samples/kanda-riverside.json';
// The real Space Twin hero, unchanged, inside a shadow root so page styles cannot reach it.
// The sample as it is, with shop names from Thailand.
const NAMES = {
  "Basket & Vine": "Talad Ban Suan",
  "Pressroom Coffee": "Boran Coffee",
  "Lumen Optical": "Waen Dee Optical",
  "Paper Crane Books": "Nok Books",
  "Northline Outfitters": "Mai Thai Studio",
  "Saffron Table": "Krua Ban Klong",
  "Motion Lab Studio": "Muay Fit Studio",
  "Kindred Pharmacy": "Ya Dee Pharmacy",
  "Homeward Goods": "Baan Wai Home",
  "Tide & Tailor": "Dai Dee Tailor",
  "Little Orchard": "Dek Dee Kids",
  "Copper Pan": "Kratha Noodles",
  "Juice Theory": "Nam Som Juice"
};
const rentRoll = sample.rentRoll.map((r) => (r.tenant ? { ...r, tenant: NAMES[r.tenant] } : r));
export function mount(host) {
  const root = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = '__HUNT_CSS__';
  const box = document.createElement('div');
  root.append(style, box);
  createApp(PlanHunt, { sample: { ...sample, name: 'Rim Klong Mall', rentRoll, image: host.dataset.image } }).mount(box);
}
