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
          "Sigma HealthTech | 05/2025 – 12/2025",
          "Software Developer • Co-op - Oakville, ON",
          "• Developed RESTful APIs and microservices using Python and FastAPI to support integrations with third-party healthcare platforms.",
          "• Implemented backend integration logic to enable data exchange between internal services and external healthcare systems.",
          "• Enhanced existing codebases to accommodate evolving business requirements and improve application maintainability.",
          "• Investigated and resolved technical issues within backend services and platform integrations, contributing to application reliability.",
          "• Leveraged Cursor for AI-assisted development, accelerating feature implementation, debugging, and code refactoring while reviewing and validating generated code.",
          "• Collaborated with a remote engineering team to implement product features, address technical challenges, and support ongoing software development.",
          "",
          "IremboGov | 07/2022 – 06/2024",
          "Software Developer • Kigali, Rwanda",
          "• Developed batch payment processing functionality for IremboPay, streamlining multi-transaction workflows and reducing manual payment processing.",
          "• Built and maintained frontend components for internal dashboards, supporting day-to-day business operations.",
          "• Implemented product enhancements within existing applications to support evolving business and functional requirements.",
          "• Worked alongside technical leads and core engineering teams to troubleshoot application issues and deliver software improvements.",
          "",
          "Awesomity Lab | 02/2022 – 05/2022",
          "Software Developer Trainee • Kigali, Rwanda",
          "• Developed full-stack web applications using React, Next.js, Node.js, and NestJS through hands-on software development projects.",
          "• Built RESTful APIs to facilitate communication between frontend applications and backend services.",
          "• Implemented frontend state management using Redux to manage application data across components.",
          "• Collaborated with fellow developers to deliver team-based software projects using Agile development practices and Git version control.",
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
