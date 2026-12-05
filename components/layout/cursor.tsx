"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function Cursor() {
  // Re-run on every route change so new pages get their reveal and hover hooks.
  const pathname = usePathname();

  useEffect(() => {
    const prefersCoarse = window.matchMedia("(pointer: coarse)").matches;
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");

    const onMouseMove = (event: MouseEvent) => {
      if (!dot || !ring) return;

      const left = `${event.clientX}px`;
      const top = `${event.clientY}px`;
      dot.style.left = left;
      dot.style.top = top;
      ring.style.left = left;
      ring.style.top = top;
    };

    const onLinkEnter = () => document.body.classList.add("hover-link");
    const onLinkLeave = () => document.body.classList.remove("hover-link");

    if (!prefersCoarse) {
      window.addEventListener("mousemove", onMouseMove);
      document.querySelectorAll("a, button, [data-link]").forEach((element) => {
        element.addEventListener("mouseenter", onLinkEnter);
        element.addEventListener("mouseleave", onLinkLeave);
      });
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

    const flow = document.getElementById("expFlow");
    const flowObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            flow?.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 },
    );

    if (flow) {
      flowObserver.observe(flow);
    }

    const cardObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" },
    );
    document.querySelectorAll(".exp-card").forEach((card) => cardObserver.observe(card));

    const terminal = document.querySelector<HTMLElement>("[data-terminal]");
    const terminalTimeouts: number[] = [];
    const typeTerminal = () => {
      if (!terminal || terminal.dataset.typed === "true") return;

      terminal.dataset.typed = "true";
      terminal.classList.add("typing");

      const lines = Array.from(terminal.querySelectorAll<HTMLElement>("[data-line]"));
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let offset = 0;

      if (prefersReducedMotion) {
        lines.forEach((line) => {
          line.parentElement?.classList.add("active");
          line.textContent = line.dataset.line ?? "";
        });
        terminal.classList.remove("typing");
        return;
      }

      lines.forEach((line) => {
        const text = line.dataset.line ?? "";
        line.textContent = "";

        const startTimeout = window.setTimeout(() => {
          let index = 0;
          line.parentElement?.classList.add("active");
          line.classList.add("typing");

          const tick = () => {
            line.textContent = text.slice(0, index);
            index += 1;

            if (index <= text.length) {
              terminalTimeouts.push(window.setTimeout(tick, 18 + Math.random() * 26));
              return;
            }

            line.classList.remove("typing");

            if (line === lines[lines.length - 1]) {
              terminal.classList.remove("typing");
            }
          };

          tick();
        }, offset);

        terminalTimeouts.push(startTimeout);
        offset += text.length * 22 + 180;
      });
    };

    const terminalObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            typeTerminal();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 },
    );

    if (terminal) {
      terminalObserver.observe(terminal);
    }

    // The graph itself is rendered on the server from real GitHub data.
    const graph = document.getElementById("contribGraph");
    const contributionCells = graph
      ? Array.from(graph.querySelectorAll<HTMLDivElement>(".contrib-cell:not(.contrib-cell-empty)"))
      : [];

    const graphObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            contributionCells.forEach((cell) => cell.classList.add("in"));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    if (graph) {
      graphObserver.observe(graph);
    }

    const rows = Array.from(document.querySelectorAll(".commit-row"));
    const commitObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            rows.forEach((row, index) => {
              window.setTimeout(() => row.classList.add("in"), index * 90);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );

    if (rows[0]?.parentElement) {
      commitObserver.observe(rows[0].parentElement);
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.body.classList.remove("hover-link");
      document.querySelectorAll("a, button, [data-link]").forEach((element) => {
        element.removeEventListener("mouseenter", onLinkEnter);
        element.removeEventListener("mouseleave", onLinkLeave);
      });
      revealObserver.disconnect();
      flowObserver.disconnect();
      cardObserver.disconnect();
      terminalObserver.disconnect();
      terminalTimeouts.forEach((timeout) => window.clearTimeout(timeout));
      graphObserver.disconnect();
      commitObserver.disconnect();
    };
  }, [pathname]);

  return (
    <>
      <div className="cursor-dot" id="cursorDot" />
      <div className="cursor-ring" id="cursorRing" />
    </>
  );
}
