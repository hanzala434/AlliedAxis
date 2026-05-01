"use client";

import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

// SSR-safe layout effect: synchronous in browser, no-op on server
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function useAlliedAxisAnimations(pathname: string) {
  // ─── Phase 1: Set initial hidden states BEFORE first browser paint ──────────
  // Runs on every route change so navigating back re-hides elements before they
  // paint, preventing the "no animation on return visit" issue.
  useIsomorphicLayoutEffect(() => {
    // Only call gsap.set when the selector actually matches elements on this page.
    // Passing a NodeList (instead of a string) to gsap.set suppresses the
    // "target not found" console warning for selectors with zero matches.
    const set = (selector: string, props: gsap.TweenVars) => {
      const els = document.querySelectorAll(selector);
      if (els.length) gsap.set(els, props);
    };

    set('[group-fade-up-item="true"]', { opacity: 0, y: 40 });
    set('[fade-up="true"]', { opacity: 0, y: 40 });
    set('[fade="true"]', { opacity: 0 });
    set('[text-anim="true"]', { opacity: 0, y: 24 });
    set('[title-anim="true"]', { opacity: 0 });
    set('[hero-title-anim="true"]', {
      opacity: 0,
      rotateX: 72,
      yPercent: -20,
      transformOrigin: "center top",
      transformPerspective: 1400,
    });
    set('[hero-subheading-anim="true"]', { opacity: 1 });
    set('[marquee-slide-left="true"]', { opacity: 0 });

    // Plan cards: initial 3D tilt states (opacity driven by parent grid's fade-up)
    const planCards = document.querySelectorAll(".plan-item");
    if (planCards[0]) gsap.set(planCards[0], { rotateY: -28, transformOrigin: "right center" });
    if (planCards[1]) gsap.set(planCards[1], { rotateX: -20, transformOrigin: "center bottom" });
    if (planCards[2]) gsap.set(planCards[2], { rotateY: 28, transformOrigin: "left center" });
  }, [pathname]);

  // ─── Phase 2: Set up animations after layout is computed ────────────────────
  // Re-runs on every route change: cleanup kills stale ScrollTriggers from the
  // previous page, then fresh ones are registered for the new page's DOM.
  useEffect(() => {
    const splitInstances: SplitType[] = [];
    const ctx = gsap.context(() => {
      // ── Title: split by chars, cascade reveal ───────────────────────────────
      document.querySelectorAll('[title-anim="true"]').forEach((el) => {
        // Make parent visible so we can split, then immediately re-hide chars
        gsap.set(el as HTMLElement, { opacity: 1 });
        const split = new SplitType(el as HTMLElement, { types: "words,chars" });
        splitInstances.push(split);
        gsap.set(split.chars, { opacity: 0, y: "110%", display: "inline-block" });

        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          onEnter: () => {
            gsap.to(split.chars, {
              opacity: 1,
              y: "0%",
              duration: 0.55,
              ease: "power3.out",
              stagger: 0.018,
            });
          },
          once: true,
        });
      });

      // ── Hero title: whole block tilts down from top ─────────────────────────
      document.querySelectorAll('[hero-title-anim="true"]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          onEnter: () => {
            gsap.to(el, {
              opacity: 1,
              rotateX: 0,
              yPercent: 0,
              duration: 1,
              ease: "power3.out",
            });
          },
          once: true,
        });
      });

      // ── Hero subheading: chars reveal left to right ─────────────────────────
      document.querySelectorAll('[hero-subheading-anim="true"]').forEach((el) => {
        gsap.set(el as HTMLElement, { opacity: 1 });
        const split = new SplitType(el as HTMLElement, { types: "words,chars" });
        splitInstances.push(split);

        // Word spans must be inline-block so the browser treats each word as an
        // atomic unit — prevents line-breaks from occurring mid-word between chars.
        gsap.set(split.words, { display: "inline-block" });
        gsap.set(split.chars, {
          opacity: 0,
          x: -12,
          display: "inline-block",
        });

        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          onEnter: () => {
            gsap.to(split.chars, {
              opacity: 1,
              x: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.03,
            });
          },
          once: true,
        });
      });

      // ── Text: paragraph slide up ─────────────────────────────────────────────
      document.querySelectorAll('[text-anim="true"]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          onEnter: () => {
            gsap.to(el, { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" });
          },
          once: true,
        });
      });

      // ── Fade-up: section elements ─────────────────────────────────────────────
      document.querySelectorAll('[fade-up="true"]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          onEnter: () => {
            gsap.to(el, { opacity: 1, y: 0, duration: 0.75, ease: "power2.out" });
          },
          once: true,
        });
      });

      // ── Simple fade ───────────────────────────────────────────────────────────
      document.querySelectorAll('[fade="true"]').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 95%",
          onEnter: () => {
            gsap.to(el, { opacity: 1, duration: 1.0, ease: "power2.out" });
          },
          once: true,
        });
      });

      // ── Group fade-up: staggered children per parent ──────────────────────────
      document
        .querySelectorAll('[group-fade-up-parent="true"]')
        .forEach((parent) => {
          const items = Array.from(
            parent.querySelectorAll('[group-fade-up-item="true"]')
          );
          if (!items.length) return;

          ScrollTrigger.create({
            trigger: parent,
            start: "top 90%",
            onEnter: () => {
              gsap.to(items, {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: "power2.out",
                stagger: 0.13,
              });
            },
            once: true,
          });
        });

      // ── Marquee: seamless infinite scroll left ────────────────────────────────
      document
        .querySelectorAll('[marquee-slide-left="true"]')
        .forEach((el, i) => {
          // Fade in first
          gsap.to(el, { opacity: 1, duration: 0.6, delay: 0.3 + i * 0.05 });

          const truck = el as HTMLElement;
          // The two identical trucks together = total width / 2 per truck
          // Animate by the width of a single truck (one copy), repeat seamlessly
          const singleWidth = truck.scrollWidth;

          gsap.fromTo(
            truck,
            { x: 0 },
            {
              x: -singleWidth,
              duration: 22,
              ease: "none",
              repeat: -1,
              modifiers: {
                x: gsap.utils.unitize((x: number) => x % singleWidth),
              },
            }
          );
        });

      // ── Hero scroll: blur + fade-out + parallax lag on overview ──────────────
      // As the user scrolls down through the hero section, the text/button area
      // blurs, fades and lags behind (positive y = moves with scroll but slower),
      // while the banner card scrolls at normal speed — appearing to rise above.
      const heroSection = document.querySelector(".home-hero-section");
      const heroOverview = document.querySelector(".home-hero-overview");

      if (heroSection && heroOverview) {
        gsap.to(heroOverview, {
          filter: "blur(12px)",
          opacity: 0,
          y: 90,          // parallax: element scrolls slower than page (lags down)
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",     // starts when hero section top hits viewport top
            end: "55% top",       // ends when 55% of section has scrolled past top
            scrub: 1,             // smooth 1s lag matching Webflow's scrub
          },
        });
      }

      // ── Plan cards: 3D tilt entrance ─────────────────────────────────────────
      // Left card tilts in from left (rotateY), center from top (rotateX), right from right.
      // The parent .plan-item-grid already has perspective:1000px in CSS.
      const planGrid = document.querySelector(".plan-item-grid");
      const planCards = document.querySelectorAll(".plan-item");

      if (planGrid && planCards.length === 3) {
        ScrollTrigger.create({
          trigger: planGrid,
          start: "top 85%",
          onEnter: () => {
            // Left card: hinge from right edge, swing left side toward viewer → flatten
            gsap.to(planCards[0], {
              rotateY: 0,
              duration: 1.1,
              ease: "power3.out",
            });
            // Center card: hinge from bottom, top swings toward viewer → flatten
            gsap.to(planCards[1], {
              rotateX: 0,
              duration: 1.1,
              ease: "power3.out",
              delay: 0.08,
            });
            // Right card: hinge from left edge, swing right side toward viewer → flatten
            gsap.to(planCards[2], {
              rotateY: 0,
              duration: 1.1,
              ease: "power3.out",
              delay: 0.16,
            });
          },
          once: true,
        });
      }

    });

    return () => {
      ctx.revert();
      splitInstances.forEach((split) => split.revert());
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [pathname]);
}
