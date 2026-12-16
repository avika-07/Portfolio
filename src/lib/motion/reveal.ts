"use client";

export type RevealEffect =
  "fade-up" | "fade-in" | "slide-left" | "slide-right" | "zoom-in";

interface RevealConfig {
  threshold?: number;
  rootMargin?: string;
}

const DEFAULT_CONFIG: Required<RevealConfig> = {
  threshold: 0.15,
  rootMargin: "0px 0px -40px 0px",
};

type AnimeModule = typeof import("animejs");
let animeModulePromise: Promise<AnimeModule> | null = null;
const pendingReveals = new WeakSet<HTMLElement>();

function getAnime(): Promise<AnimeModule> {
  if (!animeModulePromise) {
    animeModulePromise = import("animejs");
  }
  return animeModulePromise;
}

/**
 * Checks if the user prefers reduced motion.
 */
export function isReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Executes anime.js animation on target element according to its data attributes.
 */
export function animateElement(element: HTMLElement) {
  if (element.hasAttribute("data-revealed") || pendingReveals.has(element)) return;

  pendingReveals.add(element);

  void getAnime().then(({ animate, stagger }) => {
    const shouldProceed = pendingReveals.has(element) && element.isConnected;
    pendingReveals.delete(element);

    if (!shouldProceed || element.hasAttribute("data-revealed")) return;

    const effect = (element.getAttribute("data-reveal") as RevealEffect) || "fade-up";
    const delayAttr = element.getAttribute("data-reveal-delay");
    const durationAttr = element.getAttribute("data-reveal-duration");
    const staggerAttr = element.getAttribute("data-reveal-stagger");

    const baseDelay = delayAttr ? Number.parseInt(delayAttr, 10) : 0;
    const duration = durationAttr ? Number.parseInt(durationAttr, 10) : 550;

    element.setAttribute("data-revealed", "true");

    if (isReducedMotion()) return;

    // Handle stagger for direct children if requested
    if (staggerAttr) {
      const staggerTime = Number.parseInt(staggerAttr, 10) || 80;
      const targets = Array.from(element.children) as HTMLElement[];

      if (targets.length > 0) {
        animate(targets, {
          opacity: [0, 1],
          translateY: [16, 0],
          duration,
          delay: stagger(staggerTime, { start: baseDelay }),
          ease: "outCubic",
        });
        return;
      }
    }

    // Base individual element animations
    switch (effect) {
      case "fade-in":
        animate(element, {
          opacity: [0, 1],
          duration,
          delay: baseDelay,
          ease: "outCubic",
        });
        break;

      case "slide-left":
        animate(element, {
          opacity: [0, 1],
          translateX: [-24, 0],
          duration,
          delay: baseDelay,
          ease: "outCubic",
        });
        break;

      case "slide-right":
        animate(element, {
          opacity: [0, 1],
          translateX: [24, 0],
          duration,
          delay: baseDelay,
          ease: "outCubic",
        });
        break;

      case "zoom-in":
        animate(element, {
          opacity: [0, 1],
          scale: [0.94, 1],
          duration,
          delay: baseDelay,
          ease: "outCubic",
        });
        break;

      case "fade-up":
      default:
        animate(element, {
          opacity: [0, 1],
          translateY: [18, 0],
          duration,
          delay: baseDelay,
          ease: "outCubic",
        });
        break;
    }
  });
}

/**
 * Manages IntersectionObserver and MutationObserver to track and animate [data-reveal] elements.
 */
export class RevealController {
  private intersectionObserver: IntersectionObserver | null = null;
  private mutationObserver: MutationObserver | null = null;
  private mediaQuery: MediaQueryList | null = null;
  private observedElements = new WeakSet<Element>();
  private config: Required<RevealConfig>;

  constructor(config?: RevealConfig) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  private handleReducedMotionChange = (event: MediaQueryListEvent) => {
    if (event.matches) {
      document.documentElement.classList.remove("reveal-ready");
      this.revealAllImmediately();
      this.intersectionObserver?.disconnect();
      this.mutationObserver?.disconnect();
      this.intersectionObserver = null;
      this.mutationObserver = null;
    }
  };

  public init() {
    if (typeof window === "undefined") return;

    this.mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.mediaQuery.addEventListener("change", this.handleReducedMotionChange);

    if (this.mediaQuery.matches) {
      // If user prefers reduced motion, ensure reveal-ready is off and reveal immediately
      document.documentElement.classList.remove("reveal-ready");
      this.revealAllImmediately();
      return;
    }

    // Enable CSS hidden initial states when JS is running & motion is allowed
    // (Also set synchronously in <head> before first paint to prevent initial flash)
    document.documentElement.classList.add("reveal-ready");

    this.intersectionObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        const once = el.getAttribute("data-reveal-once") !== "false";

        if (entry.isIntersecting) {
          animateElement(el);
          if (once) {
            this.intersectionObserver?.unobserve(el);
          }
        } else if (!once && el.hasAttribute("data-revealed")) {
          el.removeAttribute("data-revealed");
          el.style.opacity = "";
          el.style.transform = "";
        }
      }
    }, this.config);

    this.mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of Array.from(mutation.addedNodes)) {
          if (node instanceof HTMLElement) {
            this.scan(node);
          }
        }
      }
    });

    this.mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    this.scan();
  }

  public scan(root: HTMLElement | Document = document) {
    if (typeof window === "undefined" || !this.intersectionObserver) return;

    if (root instanceof HTMLElement && root.hasAttribute("data-reveal")) {
      if (!this.observedElements.has(root) && !root.hasAttribute("data-revealed")) {
        this.intersectionObserver.observe(root);
        this.observedElements.add(root);
      }
    }

    const elements = root.querySelectorAll<HTMLElement>("[data-reveal]");
    for (const el of Array.from(elements)) {
      if (!this.observedElements.has(el) && !el.hasAttribute("data-revealed")) {
        this.intersectionObserver.observe(el);
        this.observedElements.add(el);
      }
    }
  }

  public revealAllImmediately() {
    if (typeof document === "undefined") return;
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    for (const el of Array.from(elements)) {
      el.setAttribute("data-revealed", "true");
    }
  }

  public destroy() {
    this.intersectionObserver?.disconnect();
    this.mutationObserver?.disconnect();
    this.mediaQuery?.removeEventListener("change", this.handleReducedMotionChange);
    this.intersectionObserver = null;
    this.mutationObserver = null;
    this.mediaQuery = null;
    this.observedElements = new WeakSet<Element>();
  }
}
