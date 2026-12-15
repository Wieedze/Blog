"use client";

import Link from "next/link";
import type { MouseEvent } from "react";
import { statusLabel, type Project } from "@/lib/projects";
import { goToStop } from "@/lib/projectStops";

// Every project at a glance, on the opening sheet of /projects. A click glides
// to the project's panel; where the panels aren't pinned (small screens,
// reduced motion, no JS) it opens the project's page instead.
export default function ProjectsIndex({
  groups,
}: {
  groups: { title: string; items: Project[] }[];
}) {
  const onClick = (e: MouseEvent, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!document.querySelector(".story-ready")) return;
    e.preventDefault();
    goToStop(slug);
  };

  return (
    <nav className="projects-index" aria-label="All projects">
      {groups.map((g) => (
        <div key={g.title}>
          <p className="eyebrow">{g.title}</p>
          <ul>
            {g.items.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} onClick={(e) => onClick(e, p.slug)}>
                  <span>{p.name}</span>
                  <span className={p.status === "live" ? "status-word is-strong" : "status-word"}>
                    {statusLabel[p.status]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
