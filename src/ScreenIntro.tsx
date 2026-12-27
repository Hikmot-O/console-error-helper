import { useEffect, useRef, type ReactNode } from "react";

type ScreenIntroProps = {
  // True when this screen follows a submitted answer.
  afterAnswer: boolean;
  children: ReactNode;
};

function ScreenIntro({ afterAnswer, children }: ScreenIntroProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  // After an answer, go to the top of the new screen and move focus to this
  // text so screen readers announce it.
  useEffect(() => {
    if (!afterAnswer) return;
    window.scrollTo(0, 0);
    ref.current?.focus({ preventScroll: true });
  }, [afterAnswer]);

  return (
    <p ref={ref} tabIndex={-1} className="mt-3 outline-none">
      {afterAnswer && "Answer recorded. "}
      {children}
    </p>
  );
}

export default ScreenIntro;
