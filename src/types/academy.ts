export interface GlossaryTerm {
  term: string;
  category: 'Linux' | 'Networking' | 'Web' | 'CTF';
  simpleDefinition: string;
  analogy: string;
  technicalNote: string;
}

export interface CommandToken {
  part: string;
  role: 'command' | 'flag' | 'argument' | 'operator';
  simpleMeaning: string;
  technicalMeaning: string;
}

export interface DecodableCommand {
  level: 'Baby Step' | 'Real Usage' | 'CTF Power Move';
  title: string;
  fullCommand: string;
  summarySimple: string;
  summaryTechnical: string;
  sampleOutput: string;
  tokens: CommandToken[];
}

export interface VisualModelStep {
  id: string;
  label: string;
  actor: string;
  simpleDesc: string;
  technicalDesc: string;
  packetOrCommandPreview: string;
}

export interface VirtualFileNode {
  name: string;
  type: 'file' | 'dir';
  hidden?: boolean;
  permissions: string;
  owner: string;
  content?: string;
  children?: Record<string, VirtualFileNode>;
}

export interface TerminalLabConfig {
  id: string;
  title: string;
  scenarioSimple: string;
  scenarioTechnical: string;
  targetIp: string;
  initialDir: string;
  username: string;
  hostname: string;
  flagValue: string;
  xpReward: number;
  objectives: {
    id: string;
    label: string;
    checkCommandOrOutput: string;
  }[];
  hints: [string, string, string]; // Hint 1, Hint 2, Full Solution
  filesystem: Record<string, VirtualFileNode>;
  simulatedNetwork?: {
    ports: {
      port: number;
      protocol: 'tcp' | 'udp';
      state: 'open' | 'closed' | 'filtered';
      service: string;
      version: string;
      beginnerNote: string;
    }[];
    httpRoutes?: Record<
      string,
      {
        status: number;
        statusText: string;
        headers: Record<string, string>;
        body: string;
      }
    >;
    hiddenDirs?: { path: string; status: number; size: number }[];
  };
  sudoAllowed?: string;
}

export interface AnnotatedOutputLine {
  line: string;
  annotationSimple: string;
  annotationTechnical: string;
}

export interface AnnotatedTerminalOutput {
  id: string;
  title: string;
  command: string;
  contextSimple: string;
  contextTechnical: string;
  lines: AnnotatedOutputLine[];
}

export interface CyberLinuxBridge {
  title: string;
  whyItMattersSimple: string;
  whyItMattersTechnical: string;
  topTargets: {
    artifact: string;
    locationExample: string;
    hackerUse: string;
    defenderFix: string;
  }[];
}

export interface QuizQuestionItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface OwaspCodeLine {
  lineNumber: number;
  code: string;
  highlight?: 'danger' | 'safe';
  explanation?: string;
}

export interface OwaspVulnerabilityCard {
  id: string;
  name: string;
  badge: string;
  language: 'Python (Flask)' | 'PHP';
  simpleAnalogy: string;
  technicalBreakdown: string;
  cyberLinuxConnection: string;
  ctfPayloadExample: string;
  vulnerableCode: OwaspCodeLine[];
  whyItBreaks: string;
  secureFixedCode: OwaspCodeLine[];
  howTheFixStopsIt: string;
}

export interface CodeExplorerLine {
  lineNumber: number;
  code: string;
  conceptTag: string;
  whatItDoesSimple: string;
  whatItDoesTechnical: string;
  whyItExists: string;
  proTipOrPitfall?: string;
}

export interface CodeExplorerScript {
  id: string;
  title: string;
  filename: string;
  language: 'Bash' | 'Python';
  purposeSimple: string;
  purposeTechnical: string;
  howToRunCommand: string;
  sampleOutput: string;
  lines: CodeExplorerLine[];
}

export interface Lesson {
  id: string;
  moduleId: string;
  number: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  xp: number;
  // 1. The 10-Second Picture (Everyday Analogy)
  analogy: {
    objectTitle: string;
    simpleStory: string;
    technicalStory: string;
    mappings: {
      realWorld: string;
      cyberTerm: string;
      plainMeaning: string;
    }[];
  };
  // Optional Dedicated Cyber-Linux Bridge Callout
  cyberLinuxBridge?: CyberLinuxBridge;
  // Optional Side-by-Side Vulnerable vs. Secure Fixed Code Cards (Module 10 OWASP Top 5)
  owaspVulnerabilities?: OwaspVulnerabilityCard[];
  // Optional Reusable Line-by-Line Code Explorer Scripts (Stage 7 Modules 19 & 20)
  codeExplorerScripts?: CodeExplorerScript[];
  // 2. Visual Mental Model (Interactive Flow / Diagram)
  visualModel: {
    title: string;
    type: 'os-layers' | 'folder-tree' | 'network-doors' | 'tcp-vs-udp' | 'http-inspector' | 'ctf-vpn-bridge';
    subtitleSimple: string;
    subtitleTechnical: string;
    steps: VisualModelStep[];
  };
  // 3. Click-to-Decode Commands & Code (Baby Step -> Real Usage -> CTF Power Move)
  commands: DecodableCommand[];
  // Optional Annotated Terminal Output Examples
  annotatedOutputs?: AnnotatedTerminalOutput[];
  // 4. TryHackMe / Hack The Box Bridge
  ctfBridge: {
    roomName: string;
    platform: 'TryHackMe' | 'Hack The Box';
    scenarioSimple: string;
    scenarioTechnical: string;
    clueToLookFor: string;
    numberOneMistake: string;
    proTip: string;
  };
  // 5. Hands-On Micro-Lab / Check
  lab: TerminalLabConfig;
  quizQuestion: QuizQuestionItem;
  quizQuestions?: QuizQuestionItem[];
}

export interface ModuleItem {
  id: string;
  stageId: string;
  number: number;
  title: string;
  summary: string;
  unlocked: boolean;
  lessons: Lesson[];
}

export interface StageItem {
  id: string;
  number: number;
  title: string;
  tagline: string;
  status: 'active' | 'ready-to-unlock';
  modules: ModuleItem[];
}

export interface CheatSheetEntry {
  category: 'Linux' | 'Nmap' | 'Web' | 'PrivEsc';
  command: string;
  plainEnglish: string;
  whenToUseInCtf: string;
}
