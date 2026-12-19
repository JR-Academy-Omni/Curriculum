import { type CSSProperties, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { PHONE_ASPECT, useClassroomBridge } from "./classroomBridge";
import { LessonContext } from "./lessonContext";
import { installPhoneLayout } from "./phoneLayout";
import { slides } from "./slides";

const DECK_WIDTH = 1600;
const DECK_HEIGHT = 900;
/** The app's phone layout is drawn 560 px wide and scaled to the WebView (≈ 0.65 on an iPhone). */
const PHONE_WIDTH = 560;
const PORTRAIT_PHONE = "(max-width: 700px) and (orientation: portrait)";

export default function App() {
  const [index, setIndex] = useState(() => {
    // `?slide=N` (classroom tools) or `?page=N` (Talk Deck links and talk-deck-3d's shoot-deck.mjs).
    const params = new URLSearchParams(window.location.search);
    const requested = Number(params.get("slide") ?? params.get("page"));
    return Number.isInteger(requested) && requested >= 1 && requested <= slides.length ? requested - 1 : 0;
  });
  const [scale, setScale] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const loadSlide = useCallback((next: number) => setIndex(next), []);
  const bridge = useClassroomBridge(loadSlide, slides.length);
  const { isClassroom, isApp, layout, notifySlideReady } = bridge;
  /** Opened on its own on a portrait phone: same one-column layout as the app, plus the paging bar. */
  const [portrait, setPortrait] = useState(() => window.matchMedia(PORTRAIT_PHONE).matches);
  const reviewPhone = !isClassroom && portrait;
  const phone = (isApp && layout === "phone") || reviewPhone;
  const [phoneHeight, setPhoneHeight] = useState(PHONE_WIDTH / PHONE_ASPECT);

  useEffect(() => {
    const query = window.matchMedia(PORTRAIT_PHONE);
    const onChange = () => setPortrait(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (phone) installPhoneLayout();
    const fit = () => {
      if (phone) {
        // The phone layout fills whatever the app gives it: full width, as tall as the stage.
        const next = stage.clientWidth / PHONE_WIDTH;
        setScale(next);
        if (next > 0) setPhoneHeight(stage.clientHeight / next);
        return;
      }
      setScale(Math.min(stage.clientWidth / DECK_WIDTH, stage.clientHeight / DECK_HEIGHT));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [phone]);

  // Phone layout: a slide taller than the stage scrolls; keep the part the teacher just revealed in view.
  useEffect(() => {
    if (!phone) return;
    const body = stageRef.current?.querySelector<HTMLElement>(".slide-slot:not([hidden]) .slide-body");
    if (!body) return;
    const timer = window.setTimeout(() => {
      const shown = body.querySelectorAll<HTMLElement>(".reveal.on");
      const last = shown[shown.length - 1];
      if (!last || scale <= 0) return;
      const box = body.getBoundingClientRect();
      const rect = last.getBoundingClientRect();
      const top = (rect.top - box.top) / scale + body.scrollTop;
      const bottom = (rect.bottom - box.top) / scale + body.scrollTop;
      const view = body.clientHeight;
      if (top >= body.scrollTop && bottom <= body.scrollTop + view) return;
      const target = bottom - top + 24 <= view ? bottom - view + 12 : top - 12;
      body.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [phone, scale, index, bridge.activeActionId]);

  // A new slide starts at its top.
  useEffect(() => {
    if (!phone) return;
    stageRef.current?.querySelector<HTMLElement>(".slide-slot:not([hidden]) .slide-body")?.scrollTo({ top: 0 });
  }, [phone, index]);

  useEffect(() => { if (isClassroom) notifySlideReady(index); }, [isClassroom, index, notifySlideReady]);

  // Review mode (deck opened on its own): arrow keys page through, every part shown.
  useEffect(() => {
    if (isClassroom) return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest("textarea, input, select")) return;
      if (event.key === "ArrowRight") setIndex((i) => Math.min(slides.length - 1, i + 1));
      if (event.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isClassroom]);

  const runtime = useMemo(() => ({
    isClassroom: bridge.isClassroom,
    phone,
    activeActionId: bridge.activeActionId,
    practiceCommand: bridge.practiceCommand,
    reportPractice: bridge.reportPractice
  }), [bridge.isClassroom, phone, bridge.activeActionId, bridge.practiceCommand, bridge.reportPractice]);

  return (
    <LessonContext.Provider value={runtime}>
      <div className={`stage ${isClassroom ? "in-classroom" : ""}${isApp ? ` app-mode layout-${layout}` : ""}${reviewPhone ? " app-mode layout-phone review-phone" : ""}`} ref={stageRef} data-deck-stage>
        <div className="deck-canvas" data-deck-canvas data-slide-canvas
          style={{ "--deck-scale": scale, ...(phone ? { "--deck-w": `${PHONE_WIDTH}px`, "--deck-h": `${phoneHeight}px` } : {}) } as CSSProperties}>
          {slides.map((slide, i) => (
            // Every slide stays mounted so a learner's draft in the editor survives paging.
            <div key={i} className="slide-slot" hidden={i !== index}>{slide}</div>
          ))}
        </div>
        {!isClassroom && (
          <nav className="review-nav" aria-label="翻页">
            <button type="button" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>上一页</button>
            <span>{index + 1} / {slides.length}</span>
            <button type="button" onClick={() => setIndex((i) => Math.min(slides.length - 1, i + 1))} disabled={index === slides.length - 1}>下一页</button>
          </nav>
        )}
      </div>
    </LessonContext.Provider>
  );
}
