"use client";

import { useEffect, useState } from "react";

export function useTypewriter(words: string[], start: boolean): string {
  const [text, setText] = useState("");

  useEffect(() => {
    if (!start) return;
    let w = 0;
    let i = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[w];
      i += deleting ? -1 : 1;
      setText(word.slice(0, i));
      let delay = deleting ? 35 : 75;
      if (!deleting && i === word.length) {
        deleting = true;
        delay = 1600;
      } else if (deleting && i === 0) {
        deleting = false;
        w = (w + 1) % words.length;
        delay = 350;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 300);
    return () => clearTimeout(timer);
  }, [words, start]);

  return text;
}
