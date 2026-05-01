import type { AriaAttributes, DOMAttributes } from "react";

// Extend HTML attributes to allow custom Webflow data attributes used for AlliedAxis animations
declare module "react" {
  interface HTMLAttributes<T> extends AriaAttributes, DOMAttributes<T> {
    "fade-up"?: string;
    "fade"?: string;
    "title-anim"?: string;
    "text-anim"?: string;
    "hero-title-anim"?: string;
    "hero-subheading-anim"?: string;
    "marquee-slide-left"?: string;
    "marquee-slide-right"?: string;
    "scroll-to-text-color"?: string;
    "group-fade-up-parent"?: string;
    "group-fade-up-item"?: string;
    "data-wf--button--variant"?: string;
    "data-wf--section-details--variant"?: string;
    "data-wf--service-section--variant"?: string;
    "data-wf--cta-section--variant"?: string;
    "data-w-id"?: string;
    "data-w-tab"?: string;
    "data-current"?: string;
    "data-easing"?: string;
    "data-duration-in"?: string;
    "data-duration-out"?: string;
    "data-animation"?: string;
    "data-collapse"?: string;
    "data-duration"?: string;
    "data-is-ix2-target"?: string;
    "data-animation-type"?: string;
    "data-src"?: string;
    "data-loop"?: string;
    "data-direction"?: string;
    "data-autoplay"?: string;
    "data-renderer"?: string;
    "data-default-duration"?: string;
    "data-ix2-initial-state"?: string;
  }
}
