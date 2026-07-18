// Типы данных лендинга и чат-виджета. Единый источник истины для контента,
// секций и API чата.

export type Service = {
  id: string;
  title: string;
  description: string;
  priceFrom: string; // «от … за м²»
  image: string;
};

export type Advantage = {
  title: string;
  description: string;
  icon: IconName;
};

export type ProcessStep = {
  step: number;
  title: string;
  description: string;
};

export type PortfolioItem = {
  id: string;
  title: string;
  area: string;
  beforeImage: string;
  afterImage: string;
};

export type PricingPackage = {
  id: string;
  name: string;
  priceFrom: string; // за м²
  tagline: string;
  features: string[];
  highlighted?: boolean;
};

export type Review = {
  author: string;
  role: string;
  text: string;
  rating: number; // 1..5
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ProjectFact = {
  label: string;
  value: string;
};

export type EvidenceItem = {
  title: string;
  result: string;
  details: string[];
};

export type ObjectScenario = {
  id: string;
  name: string;
  priceFrom: string;
  summary: string;
  includes: string[];
  excludes: string;
};

export type WorkflowStep = {
  title: string;
  result: string;
  document: string;
};

export type IconName =
  | "estimate"
  | "contract"
  | "clock"
  | "shield"
  | "brush"
  | "hammer"
  | "sparkles"
  | "key";

// ── Чат-виджет ──────────────────────────────────────────────

export type ChatRole = "user" | "assistant";

export type ChatMessage = {
  role: ChatRole;
  content: string;
};

// Структурированная заявка, которую собирает AI-ассистент через tool calling.
export type Lead = {
  name: string;
  phone: string;
  preferredTime?: string;
  objectType?: "новостройка" | "вторичка" | "нежилое";
  area?: number;
  repairType?: "косметический" | "капитальный" | "под ключ";
  budget?: string;
  city?: string;
  temperature?: "hot" | "warm" | "cold";
};
