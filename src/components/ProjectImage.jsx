import React, { useState } from "react";
import { Terminal } from "lucide-react";

export function ProjectImage({ project }) {
  const [failed, setFailed] = useState(false);

  if (!project.image || failed) {
    return (
      <div className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-b border-border bg-gradient-to-br from-background via-card to-accent/10 p-6">
        <div className="hero-dot-grid absolute inset-0 opacity-20" />
        <div className="relative max-w-md text-center font-mono">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded border border-accent/40 bg-accent/10">
            <Terminal className="h-6 w-6 text-accent" />
          </div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-accent">
            {project.subtitle}
          </p>
          <p className="mt-2 text-lg font-bold leading-snug text-primary">
            {project.title}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="block h-auto w-full"
    />
  );
}
