import type { ReactNode } from "react";
import { useFocusOnMount } from "./useFocusOnMount.ts";

type ScreenIntroProps = {
  progress: string;
  children: ReactNode;
};

function ScreenIntro({ progress, children }: ScreenIntroProps) {
  const progressRef = useFocusOnMount<HTMLParagraphElement>();

  return (
    <div className="mt-3">
      <p
        ref={progressRef}
        tabIndex={-1}
        className="w-fit font-semibold text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {progress}
      </p>
      <p className="mt-1 font-medium">{children}</p>
    </div>
  );
}

export default ScreenIntro;
