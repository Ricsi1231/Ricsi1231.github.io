/**
 * Motion, ported from the Nexus site: Lenis smooth scroll driven by the GSAP ticker,
 * ScrollTrigger kept in sync, and `[data-reveal]` elements faded up as they enter the
 * viewport.
 *
 * Progressive enhancement: content is visible by default. An inline script in Layout sets
 * <html data-motion="on"> before paint (only when motion is allowed) so revealed elements
 * start hidden; if this module never runs, that script's failsafe removes the flag.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const REVEAL_DISTANCE_PX = 24;
const REVEAL_STAGGER_S = 0.08;
const FALLBACK_DURATION_S = 0.7;
const EASE = 'expo.out';

function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Parses a CSS time ("300ms", "0.7s") into seconds, or returns `fallback`. */
function cssTimeToSeconds(value: string, fallback: number): number {
  const match = value.trim().match(/^(\d*\.?\d+)(ms|s)$/);
  if (!match) return fallback;
  const amount = Number(match[1]);
  return match[2] === 'ms' ? amount / 1000 : amount;
}

/**
 * Opacity only, never visibility/autoAlpha: `visibility: hidden` would drop not-yet-revealed
 * content from the accessibility tree.
 */
function setUpReveals(duration: number): void {
  try {
    gsap.set('[data-reveal]', { opacity: 0, y: REVEAL_DISTANCE_PX });
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 90%',
      once: true,
      onEnter: (elements) =>
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration,
          ease: EASE,
          stagger: REVEAL_STAGGER_S,
          overwrite: true,
        }),
    });
  } catch (error) {
    // Never leave content stuck invisible: drop GSAP's inline styles and show everything.
    gsap.set('[data-reveal]', { clearProps: 'opacity,transform' });
    throw error;
  }
}

/** The hero's lines rise in one after another on load. */
function playIntro(duration: number): void {
  const lines = document.querySelectorAll('[data-intro]');
  if (lines.length === 0) return;
  gsap.from(lines, {
    opacity: 0,
    y: REVEAL_DISTANCE_PX * 1.5,
    duration: duration * 1.4,
    ease: EASE,
    stagger: 0.12,
    clearProps: 'opacity,transform',
  });
}

function start(): void {
  const root = document.documentElement;
  if (prefersReducedMotion()) {
    delete root.dataset.motion;
    return;
  }
  // The inline failsafe already showed everything (module loaded late): hiding visible
  // content now would make it blink out and back in.
  if (root.dataset.motion !== 'on') return;

  gsap.registerPlugin(ScrollTrigger);
  const duration = cssTimeToSeconds(
    getComputedStyle(root).getPropertyValue('--transition-duration-slow'),
    FALLBACK_DURATION_S,
  );
  // `anchors: true` honours the root's scroll-padding-top (header + gap), set in global.css.
  const lenis = new Lenis({ autoRaf: false, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  setUpReveals(duration);
  playIntro(duration);
  root.dataset.motionReady = 'true';
}

start();
