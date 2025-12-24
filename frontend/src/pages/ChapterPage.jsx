import { useState } from "react";
import ChapterSelector from "../components/ChapterSelector";
import MotionLayout from "../chapters/motion/MotionLayout";
import HeatChapter from "../chapters/heat/HeatChapter";

export default function ChapterPage() {
  const [chapter, setChapter] = useState(null);

  if (!chapter) {
    return <ChapterSelector onSelect={setChapter} />;
  }

  if (chapter === "motion-time") {
    return <MotionLayout onExit={() => setChapter(null)} />;
  }

  if (chapter === "heat") {
    return <HeatChapter onExit={() => setChapter(null)} />;
  }

  return null;
}
