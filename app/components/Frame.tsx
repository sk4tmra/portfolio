import type { ReactNode } from "react";

type frameProps = {
  title: string;
  content: ReactNode;
}

export default function Frame({title, content}: frameProps) {
  return (
    <div className="frame">
      <p className="frame_title">{title}</p>
      {content}
    </div>
  );
}