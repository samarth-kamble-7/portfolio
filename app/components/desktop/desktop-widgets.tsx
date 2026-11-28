"use client";

import React from "react";
import Avatar from "../avatar";
import Symbol from "../symbol";
import { useContent } from "../../context/content-context";
import { useWindows } from "../../context/window-context";
import { useOpenTarget } from "../../hooks/use-open-file";

const TOP_SKILLS = [
  "Java",
  "Python",
  "TypeScript",
  "Spring Boot",
  "PostgreSQL",
  "Redis",
  "Apache Kafka",
  "Docker",
  "Microsoft Azure",
  "RAG",
];

const DesktopWidgets: React.FC = () => {
  const { profile, experiences, projects } = useContent();
  const { openApp } = useWindows();
  const openTarget = useOpenTarget();
  const current = experiences.find((exp) => !exp.end) ?? experiences[0];

  return (
    <aside
      aria-label="Portfolio Overview"
      className="hidden md:flex flex-col gap-3 absolute left-5 top-4 w-[284px] z-0 select-none"
      onPointerDown={(e) => e.stopPropagation()}
    >
      {/* Profile & Quick Actions Widget */}
      <div className="rounded-2xl bg-white/75 dark:bg-neutral-900/65 backdrop-blur-2xl ring-1 ring-black/10 dark:ring-white/15 shadow-lg p-4 text-neutral-900 dark:text-white">
        <div className="flex items-center gap-3">
          <Avatar className="w-11 h-11 text-14 ring-1 ring-black/10 dark:ring-white/20" />
          <div className="min-w-0">
            <div className="text-14 font-semibold truncate">{profile.name}</div>
            <div className="text-11 text-neutral-600 dark:text-neutral-300 truncate">
              {profile.role}
            </div>
          </div>
        </div>

        <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-11 font-medium text-emerald-700 dark:text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Open to Backend &amp; AI/ML Roles
        </div>

        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => openApp("preview")}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0a84ff] hover:bg-[#0070e0] text-white text-12 font-medium py-1.5 transition-colors"
          >
            <Symbol name="doc" className="w-3.5 h-3.5 invert" />
            View CV
          </button>
          <button
            type="button"
            onClick={() => openApp("mail")}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/15 text-12 font-medium py-1.5 transition-colors"
          >
            <Symbol
              name="envelope"
              className="w-3.5 h-3.5 dark:invert opacity-80"
            />
            Contact
          </button>
        </div>
      </div>

      {/* Experience & Tech Stack Widget */}
      <div className="rounded-2xl bg-white/75 dark:bg-neutral-900/65 backdrop-blur-2xl ring-1 ring-black/10 dark:ring-white/15 shadow-lg p-4 text-neutral-900 dark:text-white">
        {current && (
          <button
            type="button"
            onClick={() => openApp("notes", current.id)}
            className="w-full text-left group"
          >
            <div className="text-10 font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Current Role
            </div>
            <div className="mt-0.5 text-13 font-semibold group-hover:text-[#0a84ff] transition-colors truncate">
              {current.company}
            </div>
            <div className="text-11 text-neutral-600 dark:text-neutral-300 truncate">
              {current.role}
            </div>
          </button>
        )}

        <div className="mt-3 pt-3 border-t border-black/5 dark:border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-10 font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Tech Stack
            </span>
            <button
              type="button"
              onClick={() => openApp("finder", "tech-stack")}
              className="text-11 font-medium text-[#0a84ff] hover:underline"
            >
              View all →
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {TOP_SKILLS.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-black/5 dark:bg-white/10 px-2 py-0.5 text-11 text-neutral-800 dark:text-neutral-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Projects Widget */}
      <div className="rounded-2xl bg-white/75 dark:bg-neutral-900/65 backdrop-blur-2xl ring-1 ring-black/10 dark:ring-white/15 shadow-lg p-4 text-neutral-900 dark:text-white">
        <div className="flex items-center justify-between">
          <span className="text-10 font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Featured Projects
          </span>
          <button
            type="button"
            onClick={() => openApp("finder", "projects")}
            className="text-11 font-medium text-[#0a84ff] hover:underline"
          >
            Finder →
          </button>
        </div>
        <div className="mt-2 space-y-2">
          {projects.slice(0, 2).map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() =>
                project.link
                  ? openTarget({ type: "url", url: project.link })
                  : openApp("finder", `projects/${project.id}`)
              }
              className="w-full text-left rounded-xl bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.12] px-3 py-2 transition-colors group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-12 font-semibold truncate group-hover:text-[#0a84ff] transition-colors">
                  {project.name.split("–")[0].trim()}
                </span>
                <Symbol
                  name="arrow-up-forward-square"
                  className="w-3.5 h-3.5 shrink-0 opacity-50 group-hover:opacity-100 dark:invert"
                />
              </div>
              <div className="mt-0.5 text-11 text-neutral-600 dark:text-neutral-400 truncate">
                {project.tags.join(" · ")}
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default DesktopWidgets;
