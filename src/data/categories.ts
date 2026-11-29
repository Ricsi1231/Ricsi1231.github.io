import type { Localized } from '../i18n/types';
import type { Accent } from '../lib/ui';

/**
 * Project categories. The slug is the URL segment and is shared by both
 * languages, exactly like project slugs, so switching language on a filtered
 * page keeps the filter. The accent colours the project cards: copper for hardware,
 * probe teal for software and simulation.
 */
export const CATEGORIES = [
  {
    slug: 'embedded-hardware',
    accent: 'copper',
    label: { en: 'Embedded & Hardware', hu: 'Beágyazott és hardver' },
  },
  {
    slug: 'robotics',
    accent: 'probe',
    label: { en: 'Robotics', hu: 'Robotika' },
  },
  {
    slug: 'industrial-automation',
    accent: 'copper',
    label: { en: 'Industrial Automation', hu: 'Ipari automatizálás' },
  },
  {
    slug: 'control-simulation',
    accent: 'probe',
    label: { en: 'Control & Simulation', hu: 'Szabályozás és szimuláció' },
  },
  {
    slug: 'software-apps',
    accent: 'probe',
    label: { en: 'Software & Apps', hu: 'Szoftver és alkalmazások' },
  },
] as const satisfies readonly { slug: string; accent: Accent; label: Localized<string> }[];

export type CategoryId = (typeof CATEGORIES)[number]['slug'];

/** Label for the unfiltered tab that shows everything. */
export const ALL_LABEL: Localized<string> = { en: 'All', hu: 'Összes' };

export function getCategory(slug: CategoryId) {
  return CATEGORIES.find((category) => category.slug === slug)!;
}
