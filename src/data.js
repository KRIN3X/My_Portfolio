/**
 * Source-of-truth content for the portfolio.
 *
 * Stable shapes documented in project_overview.md — keep these fields.
 * Do NOT add new metadata fields unless a UI component actually consumes them.
 *
 * Project shape: { id, status, year, stack, links?, featured }
 * SkillGroup:    { id, items }
 * TimelineEntry: { id, start, end, url?, current?, stack? }
 *   - current: renders an "active" badge next to the role
 *   - stack:   renders tech chips under the entry
 *   - bullet points come from i18n keys `timeline.<id>.point1..N`
 */

export const PROJECTS = [
  {
    id: "presto-it",
    status: "shipped",
    year: "2026",
    stack: ["PHP", "Laravel", "MySQL", "Bootstrap", "JavaScript"],
    featured: true,
  },
  {
    id: "pocket-metropolis",
    status: "in-progress",
    year: "",
    stack: ["Godot", "Mobile", "Sim mechanics"],
    featured: true,
  },
  {
    id: "risiko-web",
    status: "in-progress",
    year: "",
    stack: ["Godot", "WebRTC", "Multiplayer", "Web export"],
    featured: true,
  },
];

export const SKILL_GROUPS = [
  {
    id: "languages",
    items: ["Java", "JavaScript", "PHP", "Python", "C#", "Lua", "HTML/CSS"],
  },
  {
    id: "backend",
    items: ["Laravel", "MySQL", "REST APIs", "Authentication"],
  },
  {
    id: "frontend",
    items: ["HTML5", "CSS", "JavaScript", "jQuery", "Bootstrap"],
  },
  {
    id: "gamedev",
    items: ["Godot", "Unity"],
  },
  {
    id: "infrastructure",
    items: [
      "Veeam Backup & Replication",
      "ExaGrid Tiered Backup Storage",
      "Dell PowerProtect Data Domain",
      "Dell PowerScale",
      "Dell PowerStore",
    ],
  },
  {
    id: "systems",
    items: ["VMware vSphere", "vCenter", "vSAN", "Windows Server", "Debian Linux"],
  },
  {
    id: "methodologies",
    items: ["Agile", "Scrum", "OOP", "MVC", "Responsive Design", "Incident management"],
  },
  {
    id: "tools",
    items: ["Git", "Cursor", "Visual Studio Code", "Eclipse", "Miro", "WIIT Service Desk"],
  },
];

export const TIMELINE = [
  {
    id: "eurcon",
    start: "2026-09",
    end: "2027-03",
    current: true,
    stack: [
      "Veeam B&R",
      "Dell Data Domain",
      "PowerScale",
      "PowerStore",
      "VMware vSphere",
      "Windows Server",
      "Debian",
    ],
  },
  {
    id: "hackademy",
    start: "2026-02",
    end: "2026-06",
    url: "https://aulab.it/hackademy",
  },
  {
    id: "unicam",
    start: "2021-09",
    end: "2024-01",
    url: "https://www.unicam.it/",
  },
  {
    id: "eximia",
    start: "2020-02",
    end: "2020-04",
    url: undefined,
  },
  {
    id: "freud",
    start: "2016",
    end: "2020",
    url: "https://www.istitutofreud.it/",
  },
];
