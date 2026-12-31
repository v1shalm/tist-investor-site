"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const EASE = "expo.out";

export default function Behaviour() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: (() => void)[] = [];
    const ctx = gsap.context(() => {});
    cleanups.push(() => ctx.revert());

    let lenis: Lenis | null = null;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.09, autoRaf: false });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      cleanups.push(() => {
        gsap.ticker.remove(tick);
        lenis?.destroy();
      });
    }

    const scrollToEl = (el: HTMLElement, immediate = false) => {
      if (lenis) lenis.scrollTo(el, { immediate, duration: 1.6 });
      else el.scrollIntoView({ behavior: immediate || reduced ? "auto" : "smooth" });
    };

    const theme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const switchEl = document.querySelector<HTMLElement>(".switch");
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".switch a"));
    const thumb = document.querySelector<HTMLElement>(".switch-thumb");
    let active = "";

    const setActive = (id: string) => {
      if (id === active) return;
      active = id;
      const link = links.find((l) => l.dataset.chapter === id);
      links.forEach((l) => l.setAttribute("aria-current", String(l === link)));
      if (switchEl) {
        switchEl.classList.toggle("on", !!link);
        gsap.to(switchEl, { opacity: link ? 1 : 0, y: link ? 0 : -12, duration: reduced ? 0 : 0.5, ease: EASE });
      }
      if (thumb && link) {
        gsap.to(thumb, { x: link.offsetLeft, width: link.offsetWidth, duration: reduced ? 0 : 0.6, ease: EASE });
      }
    };

    ctx.add(() => {
      document.querySelectorAll<HTMLElement>("[data-palette]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 35%",
          end: "bottom 35%",
          onToggle: (self) => {
            if (!self.isActive) return;
            window.dispatchEvent(new CustomEvent("tist:palette", { detail: el.dataset.palette }));
            if (theme) theme.content = el.dataset.palette === "itra" ? "#1a1036" : "#0a1b31";
            setActive(el.classList.contains("chapter") ? el.id : "");
          },
        });
      });
    });

    links.forEach((link) => {
      const onClick = (e: MouseEvent) => {
        const target = document.getElementById(link.dataset.chapter!);
        if (!target) return;
        e.preventDefault();
        history.replaceState(null, "", `#${target.id}`);
        scrollToEl(target);
      };
      link.addEventListener("click", onClick);
      cleanups.push(() => link.removeEventListener("click", onClick));
    });

    const hashTarget = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (hashTarget) requestAnimationFrame(() => scrollToEl(hashTarget, true));

    if (!reduced) {
      ctx.add(() => {
        const intro = gsap.timeline({ delay: 0.15 });
        intro
          .from(".hero-title .line > span", { yPercent: 110, duration: 1.4, ease: EASE, stagger: 0.09 })
          .from(".hero-line", { y: 18, opacity: 0, duration: 1.1, ease: EASE }, 0.35)
          .from(".hero-mark", { opacity: 0, duration: 1 }, 0.2);


        gsap.utils.toArray<HTMLElement>(".opener").forEach((op) => {
          const words = op.querySelectorAll(".word > span");
          const line = op.querySelector(".opener-line");
          const tl = gsap.timeline({ scrollTrigger: { trigger: op, start: "top 70%", once: true } });
          tl.from(words, { yPercent: 115, rotate: 4, duration: 1.3, ease: EASE, stagger: 0.07 });
          if (line) tl.from(line, { y: 16, opacity: 0, duration: 1, ease: EASE }, 0.3);
          const strip = op.querySelector(".strip");
          if (strip) tl.from(strip, { y: 60, opacity: 0, duration: 1.4, ease: EASE }, 0.4);
        });

        gsap.utils.toArray<HTMLElement>(".also").forEach((also) => {
          gsap.from(also.querySelectorAll(".also-title, .also-item"), {
            y: 40,
            opacity: 0,
            duration: 1.1,
            ease: EASE,
            stagger: 0.08,
            scrollTrigger: { trigger: also, start: "top 75%", once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>(".deck").forEach((deck) => {
          const cards = Array.from(deck.querySelectorAll<HTMLElement>(".card"));
          cards.forEach((card, i) => {
            const tilt = card.querySelector<HTMLElement>(".tilt");
            const copy = card.querySelector<HTMLElement>(".card-copy");
            if (tilt) {
              gsap.fromTo(
                tilt,
                { rotateX: 32, rotateZ: -5, y: 120, scale: 0.9 },
                {
                  rotateX: 0,
                  rotateZ: 0,
                  y: 0,
                  scale: 1,
                  ease: "none",
                  scrollTrigger: { trigger: card, start: "top bottom", end: "top top", scrub: 0.6 },
                },
              );
            }
            if (copy) {
              gsap.from(copy, {
                y: 60,
                opacity: 0,
                ease: "none",
                scrollTrigger: { trigger: card, start: "top 85%", end: "top 25%", scrub: 0.6 },
              });
            }
            const next = cards[i + 1];
            if (next) {
              const st = { trigger: next, start: "top bottom", end: "top top", scrub: true };
              gsap.to(card, { scale: 0.9, borderRadius: 40, ease: "none", scrollTrigger: st });
              gsap.to(card.querySelector(".shade"), { opacity: 0.55, ease: "none", scrollTrigger: { ...st } });
            }
          });
        });
      });

      const pans = Array.from(document.querySelectorAll<HTMLElement>(".card-wide"));
      const panIo = new IntersectionObserver(
        (items) =>
          items.forEach(({ target, isIntersecting }) => {
            const shot = target.querySelector<HTMLElement>(".shot-wide");
            const stage = target.querySelector<HTMLElement>(".card-stage");
            if (!shot || !stage) return;
            gsap.killTweensOf(shot, "x");
            const travel = Math.max(0, shot.offsetWidth - stage.clientWidth + 24);
            if (isIntersecting && travel > 0) {
              gsap.to(shot, { x: -travel, duration: travel / 40, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.8 });
            }
          }),
        { threshold: 0.6 },
      );
      pans.forEach((p) => panIo.observe(p));
      cleanups.push(() => panIo.disconnect());

      if (fine) {
        const tilts = Array.from(document.querySelectorAll<HTMLElement>(".card .shot"));
        const onMove = (e: PointerEvent) => {
          const x = e.clientX / window.innerWidth - 0.5;
          const y = e.clientY / window.innerHeight - 0.5;
          tilts.forEach((t) => gsap.to(t, { rotateY: x * 10, rotateX: -y * 8, duration: 0.8, ease: "power3.out", overwrite: "auto" }));
        };
        window.addEventListener("pointermove", onMove);
        cleanups.push(() => window.removeEventListener("pointermove", onMove));
      }
    } else {
      setActive("");
    }

    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>("main video[data-src]"));
    const io = new IntersectionObserver(
      (items) =>
        items.forEach(({ target, isIntersecting }) => {
          const video = target as HTMLVideoElement;
          if (isIntersecting && !reduced) {
            if (!video.src) video.src = video.dataset.src!;
            video.play().catch(() => {});
          } else video.pause();
        }),
      { threshold: 0.5 },
    );
    videos.forEach((v) => io.observe(v));
    cleanups.push(() => io.disconnect());

    const dialog = document.querySelector<HTMLDialogElement>(".viewer");
    const stage = dialog?.querySelector<HTMLElement>(".viewer-stage");
    const closeBtn = dialog?.querySelector<HTMLButtonElement>(".viewer-close");
    let opener: HTMLElement | null = null;

    const open = (shot: HTMLElement) => {
      if (!dialog || !stage) return;
      opener = shot;
      const from = shot.getBoundingClientRect();
      const label = shot.getAttribute("aria-label")?.replace("Open larger: ", "") ?? "";
      let media: HTMLImageElement | HTMLVideoElement;
      if (shot.dataset.video) {
        const v = document.createElement("video");
        v.src = shot.dataset.video;
        v.poster = shot.dataset.full!;
        v.muted = true;
        v.playsInline = true;
        v.loop = true;
        if (reduced) v.controls = true;
        else v.autoplay = true;
        v.setAttribute("aria-label", label);
        media = v;
      } else {
        const img = document.createElement("img");
        img.src = shot.dataset.full!;
        img.alt = label;
        media = img;
      }
      stage.replaceChildren(media);
      dialog.showModal();
      lenis?.stop();
      if (reduced) return;
      const animate = () => {
        const to = media.getBoundingClientRect();
        if (!to.width) return;
        gsap.from(media, {
          x: from.left + from.width / 2 - (to.left + to.width / 2),
          y: from.top + from.height / 2 - (to.top + to.height / 2),
          scale: Math.min(from.width / to.width, from.height / to.height),
          duration: 0.7,
          ease: EASE,
        });
      };
      if (media instanceof HTMLImageElement && !media.complete) media.addEventListener("load", animate, { once: true });
      else if (media instanceof HTMLVideoElement) media.addEventListener("loadedmetadata", animate, { once: true });
      else animate();
    };

    const close = () => dialog?.open && dialog.close();
    const onShot = (e: MouseEvent) => {
      const shot = (e.target as HTMLElement).closest<HTMLElement>(".shot");
      if (shot) open(shot);
    };
    const onDialogClick = (e: MouseEvent) => {
      if (e.target === dialog || e.target === stage) close();
    };
    const onClosed = () => {
      stage?.replaceChildren();
      lenis?.start();
      opener?.focus({ preventScroll: true });
    };
    document.addEventListener("click", onShot);
    dialog?.addEventListener("click", onDialogClick);
    dialog?.addEventListener("close", onClosed);
    closeBtn?.addEventListener("click", close);
    cleanups.push(() => {
      document.removeEventListener("click", onShot);
      dialog?.removeEventListener("click", onDialogClick);
      dialog?.removeEventListener("close", onClosed);
      closeBtn?.removeEventListener("click", close);
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    cleanups.push(() => window.removeEventListener("load", onLoad));

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
