import { type CSSProperties, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import { useClassroomBridge } from "./classroomBridge";
import { LessonContext } from "./lessonContext";
import { slides } from "./slides";

const DECK_WIDTH = 1600;
const DECK_HEIGHT = 900;

export default function App() {
  const [index, setIndex] = useState(() => {
    const requested = Number(new URLSearchParams(window.location.search).get("slide"));
    return Number.isInteger(requested) && requested >= 1 && requested <= slides.length ? requested - 1 : 0;
  });
  const [scale, setScale] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const loadSlide = useCallback((next: number) => setIndex(next), []);
  const bridge = useClassroomBridge(loadSlide, slides.length);
  const { isClassroom, notifySlideReady } = bridge;

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => setScale(Math.min(stage.clientWidth / DECK_WIDTH, stage.clientHeight / DECK_HEIGHT));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => notifySlideReady(index), [index, notifySlideReady]);

  // Review mode (deck opened on its own): arrow keys page through, every part shown.
  useEffect(() => {
    if (isClassroom) return;
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).tagName === "TEXTAREA") return;
      if (event.key === "ArrowRight") setIndex((i) => Math.min(slides.length - 1, i + 1));
      if (event.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isClassroom]);

  const runtime = useMemo(() => ({
    isClassroom: bridge.isClassroom,
    activeActionId: bridge.activeActionId,
    practiceCommand: bridge.practiceCommand,
    reportPractice: bridge.reportPractice
  }), [bridge.isClassroom, bridge.activeActionId, bridge.practiceCommand, bridge.reportPractice]);

  return (
    <LessonContext.Provider value={runtime}>
      <div className={`stage ${isClassroom ? "in-classroom" : ""}`} ref={stageRef} data-deck-stage>
        <div className="deck-canvas" data-deck-canvas style={{ "--deck-scale": scale } as CSSProperties}>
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
