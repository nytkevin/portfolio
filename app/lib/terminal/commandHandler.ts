import {
  availableCommands,
  portfolioCommandData,
  type CommandResult,
} from "./commands";
import { isThemeName, themeNames, type ThemeName } from "./themes";

export type CommandContext = {
  currentTheme: ThemeName;
  history: string[];
  startedAt: number;
};

const portfolioFiles = [
  "projects/",
  "about.txt",
  "skills.json",
  "experience.log",
  "contact.md",
];
const fileCommands: Record<
  string,
  "about" | "skills" | "experience" | "contact"
> = {
  "about.txt": "about",
  "skills.json": "skills",
  "experience.log": "experience",
  "contact.md": "contact",
};

export function parseCommand(input: string) {
  const [name = "", ...args] = input.trim().split(/\s+/);
  return { name: name.toLowerCase(), args };
}

export function handleCommand(
  input: string,
  context: CommandContext,
): CommandResult {
  const { name, args } = parseCommand(input);

  switch (name) {
    case "help":
      return { type: "help" };
    case "about":
      return { type: "about", text: portfolioCommandData.about };
    case "projects":
      return { type: "projects", projects: portfolioCommandData.projects };
    case "skills":
      return {
        type: "skills",
        technologies: portfolioCommandData.technologies,
      };
    case "experience":
      return {
        type: "experience",
        lines: [
          "Wrytte | 05/2026 – Present",
          "Frontend Developer • Internship (Remote) - Canada",
          "• Built responsive client web applications with React, Next.js, and TypeScript, managing delivery from requirements through production deployment.",
          "• Integrated Stripe payments into an e-commerce application, enabling secure purchases and reducing checkout time by 20%.",
          "• Delivered reusable React UI components in one week, translating client requirements into responsive interfaces and achieving 80% client satisfaction.",
          "• Refactored legacy interfaces into modular React components, reducing frontend development time by 25% and simplifying maintenance.",
          "• Automated tests and resolved UI and application issues to improve code quality.",
          "• Developed and integrated REST APIs with frontend state management, improving data-loading speed by 25% across backend services and third-party platforms.",
          "• Automated builds and deployments with GitHub Actions, Docker, and Vercel.",
          "",
          "SolvIt Africa | 07/2023 – 05/2024",
          "Full Stack  Developer • Kigali, Rwanda",
          "• Developed frontend interfaces and UI components for a client-facing application, focusing on usability and responsive layouts.",
          "• Supported Node.js backend development by implementing application logic, integrating APIs, and resolving issues.",
          "• Connected UI components to REST APIs, handling loading, error, and empty states.",
          "• Debugged layout and functionality issues across screen sizes and browsers.",
          "• Collaborated with teammates through code reviews, Git workflows, and feature discussions.",
          "",
          "Freelance | 03/2021 – 06/2023",
          "Self-employed Web Developer • Kigali, Rwanda",
          "• Built school websites with HTML and CSS, improving page load speed by 20%.",
          "• Managed website projects independently, turning schools’ needs into accessible online information.",
          "• Kept static school websites lightweight and responsive with appropriately sized images.",
        ],
      };
    case "contact":
      return {
        type: "contact",
        email: portfolioCommandData.contact.email,
        socialLinks: portfolioCommandData.contact.socialLinks,
      };
    case "clear":
      return { type: "clear" };
    case "ls":
      return { type: "ls", files: portfolioFiles };
    case "cat": {
      const file = args[0];
      if (!file)
        return { type: "cat-error", message: "cat: missing file name." };
      const mappedCommand = fileCommands[file.toLowerCase()];
      if (!mappedCommand)
        return { type: "cat-error", message: `cat: ${file}: no such file.` };
      return handleCommand(mappedCommand, context);
    }
    case "theme":
      if (!args[0])
        return {
          type: "theme-list",
          currentTheme: context.currentTheme,
          themes: themeNames,
        };
      {
        const requestedTheme = args[0].toLowerCase();
        return isThemeName(requestedTheme)
          ? { type: "theme-set", theme: requestedTheme }
          : { type: "theme-error", theme: args[0], themes: themeNames };
      }
    case "neofetch":
      return {
        type: "neofetch",
        currentTheme: context.currentTheme,
        uptime: Math.max(
          0,
          Math.floor((Date.now() - context.startedAt) / 1000),
        ),
      };
    case "whoami":
      return { type: "text", text: "visitor" };
    case "date":
      return { type: "text", text: new Date().toString() };
    case "echo":
      return { type: "text", text: args.join(" ") };
    case "history":
      return {
        type: "history",
        commands: context.history.filter((command) => command !== "history"),
      };
    default:
      return {
        type: "error",
        command: input.trim() || "(empty)",
      };
  }
}

export function getCommandSuggestions(input: string) {
  const query = input.trim().toLowerCase();

  return availableCommands
    .map((command) => command.name)
    .filter((command) => command.startsWith(query));
}

export { availableCommands };
