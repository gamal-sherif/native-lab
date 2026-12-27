import {
  LayoutDashboard,
  Brain,
  Code2,
  Map,
  Library,
  Route,
  Boxes,
  Folder,
  Cable,
  Trophy,
  ClipboardCheck,
  Bookmark,
  Award,
  Settings,
  Terminal,
  FolderKanban,
} from "lucide-react";
const pageIcons = {
  overview: LayoutDashboard,
  learning: Brain,
  path: Route,
  roadmap: Map,
  library: Library,
  api: Cable,
  playground: Code2,
  projects: Folder,
  "project-studio": FolderKanban,
  "developer-lab": Terminal,
  anatomy: Boxes,
  challenges: Trophy,
  exam: ClipboardCheck,
  saved: Bookmark,
  certificate: Award,
};
import React, { useId, useEffect, useState } from "react";
import { Pixel } from "../components/Art";
import { navAr, tr } from "../locales/ui";

export const pages = [
  ["overview", "Overview", "overview"],
  ["learning", "Learning studio", "learning"],
  ["path", "Study path", "path"],
  ["roadmap", "Roadmap", "roadmap"],
  ["library", "Library", "library"],
  ["api", "API Lab", "api"],
  ["playground", "Coding playground", "code"],
  ["projects", "Projects", "folder"],
  ["project-studio", "Project studio", "folder"],
  ["developer-lab", "Developer lab", "code"],
  ["anatomy", "Component anatomy", "anatomy"],
  ["challenges", "Challenges", "award"],
  ["exam", "Final exam", "clipboard"],
  ["saved", "Saved", "bookmark"],
  ["certificate", "Certificate", "certificate"],
] as const;

export const legacyPages = [["toolkit", "Repair & errors", "wrench"]] as const;

export const sectionHeadings: Record<string, string> = {
  overview: "Learn",
  api: "Practice",
  saved: "Personal",
};

export const icons = ["js", "ts", "react", "rn", "styling", "network"];

let failed = false;
export function storageFailed() {
  return failed;
}

export function useStored<T>(
  key: string,
  start: T,
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [v, set] = useState<T>(() => {
    try {
      return (
        JSON.parse(localStorage.getItem("native1:" + key) ?? "null") ?? start
      );
    } catch {
      return start;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("native1:" + key, JSON.stringify(v));
    } catch {
      failed = true;
      window.dispatchEvent(new Event("store-error"));
    }
  }, [key, v]);
  return [v, set];
}

export function change<T>(list: T[], v: T) {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

export function Logo() {
  const uid = useId();
  return (
    <a className="logo" href="#overview">
      <svg
        width="36"
        height="36"
        viewBox="60 60 392 392"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id={uid + "sky"} x2=".8" y2="1">
            <stop stopColor="#292955" />
            <stop offset="1" stopColor="#101329" />
          </linearGradient>
          <linearGradient id={uid + "cap"} x2=".85" y2="1">
            <stop stopColor="#eadfff" />
            <stop offset="1" stopColor="#ac94ff" />
          </linearGradient>
        </defs>
        <path fill="#7458ee" d="M88 288l168 84 168-84v46l-168 86-168-86Z" />
        <path fill="#a48aff" d="M88 208l168 84 168-84v48l-168 86-168-86Z" />
        <path fill={"url(#" + uid + "cap)"} d="M88 176l168-85 168 85-168 85Z" />
        <path
          stroke="#453294"
          strokeWidth="15"
          strokeLinejoin="round"
          strokeLinecap="round"
          fill="none"
          d="m226 153-42 23 42 21m60-44 42 23-42 21"
        />
      </svg>
      <span>Native Lab</span>
    </a>
  );
}

export function Sidebar({
  section,
  savedCount,
  hasCertificate,
  onNavigate,
  onAssistant,
  onSettings,
  language = "en",
}: {
  section: string;
  savedCount: number;
  hasCertificate: boolean;
  onNavigate: () => void;
  onAssistant: () => void;
  onSettings: () => void;
  language?: string;
}) {
  return (
    <aside
      id="primary-navigation"
      aria-label={tr(language, "Navigation", "التنقل")}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) onNavigate();
      }}
    >
      <Logo />
      <nav aria-label={tr(language, "Main navigation", "التنقل الرئيسي")}>
        {pages.map(([url, name]) => (
          <React.Fragment key={url}>
            {sectionHeadings[url] && (
              <div className="navheading">
                {language === "ar"
                  ? navAr[sectionHeadings[url]]
                  : sectionHeadings[url]}
              </div>
            )}
            <a
              title={language === "ar" ? navAr[url] : name}
              aria-label={language === "ar" ? navAr[url] : name}
              aria-current={url === section ? "page" : undefined}
              className={url === section ? "current" : ""}
              href={"#" + url}
            >
              {React.createElement(pageIcons[url], { size: 18 })}
              <span>{language === "ar" ? navAr[url] : name}</span>
              {url === "saved" && savedCount > 0 && <em>{savedCount}</em>}
              {url === "certificate" && hasCertificate && <em>✓</em>}
            </a>
          </React.Fragment>
        ))}
      </nav>
      <div className="bottom">
        <button
          className="assistant"
          onClick={onAssistant}
          title={tr(language, "Native Assistant", "المساعد التعليمي")}
        >
          <Pixel type={0} />
          <span>{tr(language, "Native Assistant", "المساعد التعليمي")}</span>
        </button>
        <button
          title={tr(language, "Settings", "الإعدادات")}
          onClick={onSettings}
        >
          <Settings />
          <span>{tr(language, "Settings", "الإعدادات")}</span>
        </button>
      </div>
    </aside>
  );
}
