import type { ReactNode } from "react";

export function ToolDoc(props: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <article>
      <header className="dh-header">
        <h1>{props.title}</h1>
        {props.description ? <p className="dh-lead">{props.description}</p> : null}
      </header>
      <div className="pb-20">{props.children}</div>
    </article>
  );
}
