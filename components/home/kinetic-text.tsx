import { Fragment } from "react";
import { CSSProperties } from "react";

interface KineticTextProps {
  text: string;
  /** Offsets the stagger so a second line can follow the first. */
  startAt?: number;
}

export const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;

// Each word rises out of its own mask (see .kw in globals.css). Pure CSS, so it plays without scripting.
export const KineticText = ({ text, startAt = 0 }: KineticTextProps) => {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="kw">
            <span style={{ "--d": startAt + index } as CSSProperties}>{word}</span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
};
