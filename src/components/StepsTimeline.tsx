"use client";

import { useEffect, useRef } from "react";

type Step = { title: string; text: string };

/**
 * Etapas do atendimento como timeline.
 * A linha dourada se preenche conforme a rolagem (horizontal no desktop,
 * vertical abaixo de 960 px) e cada etapa "acende" quando a linha chega
 * ao seu marcador. Sem JavaScript ou com "reduzir movimento", tudo aparece
 * completo.
 */
export function StepsTimeline({ steps, headingLevel }: { steps: Step[]; headingLevel: "h2" | "h3" }) {
  const H = headingLevel;
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const vertical = window.matchMedia("(max-width: 959px)");
    const items = Array.from(list.querySelectorAll<HTMLElement>(".step"));
    const track = list.querySelector<HTMLElement>(".timeline");

    let thresholds: number[] = [];
    let frame = 0;

    // Posição de cada marcador ao longo da linha (0 → 1)
    const measure = () => {
      if (!track) return;
      const t = track.getBoundingClientRect();
      const length = vertical.matches ? t.height : t.width;
      thresholds = items.map((item) => {
        const node = item.querySelector<HTMLElement>(".step__node");
        if (!node || !length) return 0;
        const n = node.getBoundingClientRect();
        const offset = vertical.matches ? n.top + n.height / 2 - t.top : n.left + n.width / 2 - t.left;
        return Math.max(0, Math.min(1, offset / length));
      });
    };

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        list.style.setProperty("--p", "1");
        items.forEach((item) => item.classList.add("is-active"));
        return;
      }

      const vh = window.innerHeight;
      const r = list.getBoundingClientRect();
      let p: number;

      if (vertical.matches) {
        // A ponta da linha acompanha um ponto a 62% da altura da tela
        p = (vh * 0.62 - r.top) / r.height;
      } else {
        // Preenche enquanto o topo da lista vai de 85% a 35% da tela
        p = (vh * 0.85 - r.top) / (vh * 0.5);
      }
      p = Math.max(0, Math.min(1, p));

      list.style.setProperty("--p", p.toFixed(4));
      items.forEach((item, i) => item.classList.toggle("is-active", p >= thresholds[i] - 0.001 && p > 0));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const remeasure = () => {
      measure();
      schedule();
    };

    list.classList.add("is-timeline");
    measure();
    update();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", remeasure);
    vertical.addEventListener("change", remeasure);
    reduce.addEventListener("change", schedule);
    document.fonts?.ready.then(remeasure);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", remeasure);
      vertical.removeEventListener("change", remeasure);
      reduce.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div ref={listRef} className="steps-timeline">
      <div className="timeline" aria-hidden="true">
        <span className="timeline__fill" />
      </div>
      <ol className="steps">
      {steps.map((step, i) => (
        <li key={step.title} className="step">
          <span className="step__node" aria-hidden="true" />
          <span className="step__num" aria-hidden="true">
            {i + 1}
          </span>
          <H className="step__title">
            <span className="sr-only">{i + 1}. </span>
            {step.title}
          </H>
          <p className="step__text">{step.text}</p>
        </li>
      ))}
      </ol>
    </div>
  );
}
