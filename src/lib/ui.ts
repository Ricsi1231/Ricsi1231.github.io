/**
 * Variant class builders for the UI primitives, ported from the Nexus site. Every class is
 * written out in full so Tailwind's scanner can see it. Callers' extra `class` props are for
 * layout only.
 */

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type Tone = 'neutral' | 'brass' | 'probe' | 'copper' | 'warn';
export type Accent = 'brass' | 'probe' | 'copper';

const join = (...parts: ReadonlyArray<string | false | undefined | null>): string =>
  parts.filter(Boolean).join(' ');

const BUTTON_BASE =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition duration-base ease-out-expo';

const BUTTON_VARIANT: Readonly<Record<ButtonVariant, string>> = {
  primary: 'bg-brass text-ground hover:bg-brass-bright hover:shadow-glow-brass',
  secondary: 'border border-edge text-ink hover:bg-panel-2 hover:border-ink-3',
  ghost: 'text-ink-2 hover:text-ink',
};

const BUTTON_SIZE: Readonly<Record<ButtonSize, string>> = {
  sm: 'text-small px-3 py-2',
  md: 'text-small px-4 py-2.5',
  lg: 'text-body px-6 py-3',
};

export interface ButtonOptions {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly block?: boolean;
}

export function buttonClasses({
  variant = 'primary',
  size = 'md',
  block = false,
}: ButtonOptions = {}): string {
  return join(BUTTON_BASE, BUTTON_VARIANT[variant], BUTTON_SIZE[size], block && 'w-full');
}

const BADGE_BASE =
  'inline-flex items-center gap-1.5 rounded-sm px-2 py-0.5 text-caption font-medium tracking-wide';

const BADGE_TONE: Readonly<Record<Tone, string>> = {
  neutral: 'bg-panel-2 text-ink-2',
  brass: 'bg-brass/12 text-brass',
  probe: 'bg-probe/12 text-probe',
  copper: 'bg-copper/12 text-copper',
  warn: 'bg-warn-bg text-warn',
};

export function badgeClasses(tone: Tone = 'neutral'): string {
  return join(BADGE_BASE, BADGE_TONE[tone]);
}

const CARD_BASE = 'rounded-lg border border-edge bg-panel shadow-panel';

const CARD_ACCENT: Readonly<Record<Accent, string>> = {
  brass: 'border-t-2 border-t-brass',
  probe: 'border-t-2 border-t-probe',
  copper: 'border-t-2 border-t-copper',
};

const CARD_INTERACTIVE =
  'transition duration-base ease-out-expo hover:-translate-y-0.5 hover:shadow-glow-probe';
/** Brighten the edges on hover, but leave an accent's top stripe alone. */
const CARD_HOVER_BORDER = {
  plain: 'hover:border-ink-3',
  accented: 'hover:border-x-ink-3 hover:border-b-ink-3',
} as const;

export interface CardOptions {
  readonly accent?: Accent;
  readonly interactive?: boolean;
  /** Padding is off for cards whose image bleeds to the edge. */
  readonly padded?: boolean;
}

export function cardClasses({
  accent,
  interactive = false,
  padded = true,
}: CardOptions = {}): string {
  return join(
    CARD_BASE,
    padded && 'p-6',
    accent && CARD_ACCENT[accent],
    interactive && CARD_INTERACTIVE,
    interactive && CARD_HOVER_BORDER[accent ? 'accented' : 'plain'],
  );
}

/** Text and marker colour for an accent, for icons and list bullets inside a card. */
export const ACCENT_TEXT: Readonly<Record<Accent, string>> = {
  brass: 'text-brass',
  probe: 'text-probe',
  copper: 'text-copper',
};
