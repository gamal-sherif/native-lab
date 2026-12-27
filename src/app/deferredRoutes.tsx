import { lazy } from "react";
export const Workspace = lazy(() =>
  import("../features/Lesson").then((m) => ({ default: m.Workspace })),
);
export const Anatomy = lazy(() =>
  import("../features/Anatomy").then((m) => ({ default: m.Anatomy })),
);
export const Playground = lazy(() =>
  import("../features/Playground").then((m) => ({ default: m.Playground })),
);
export const LearningHub = lazy(() =>
  import("../features/LearningHub").then((m) => ({ default: m.LearningHub })),
);
export const Challenges = lazy(() =>
  import("../features/Tools").then((m) => ({ default: m.Challenges })),
);
export const Toolkit = lazy(() =>
  import("../features/Tools").then((m) => ({ default: m.Toolkit })),
);
export const Roadmap = lazy(() =>
  import("../features/Roadmap").then((m) => ({ default: m.Roadmap })),
);
export const Library = lazy(() =>
  import("../features/Library").then((m) => ({ default: m.Library })),
);
export const Profile = lazy(() =>
  import("../features/Profile").then((m) => ({ default: m.Profile })),
);
export const Project = lazy(() =>
  import("../features/Projects").then((m) => ({ default: m.Project })),
);
export const ModuleProjectPage = lazy(() =>
  import("../features/ModuleProjects").then((m) => ({
    default: m.ModuleProjectPage,
  })),
);
export const PortfolioPage = lazy(() =>
  import("../features/ModuleProjects").then((m) => ({
    default: m.PortfolioPage,
  })),
);
export const ProjectsHome = lazy(() =>
  import("../features/ModuleProjects").then((m) => ({
    default: m.ProjectsHome,
  })),
);

export const SearchDialog = lazy(() =>
  import("../features/SearchDialog").then((m) => ({ default: m.SearchDialog })),
);
export const Api = lazy(() =>
  import("../simulations/Labs").then((m) => ({ default: m.Api })),
);
export const StudyPath = lazy(() =>
  import("../features/Course").then((m) => ({ default: m.StudyPath })),
);
export const ExamPage = lazy(() =>
  import("../features/Course").then((m) => ({ default: m.ExamPage })),
);
export const CertificatePage = lazy(() =>
  import("../features/Course").then((m) => ({ default: m.CertificatePage })),
);

export const ProjectStudio = lazy(() =>
  import("../features/ProjectStudio").then((m) => ({
    default: m.ProjectStudio,
  })),
);
export const DeveloperLab = lazy(() =>
  import("../features/DeveloperLab").then((m) => ({ default: m.DeveloperLab })),
);
