// Типы данных лендинга и чат-виджета. Единый источник истины для контента,
// секций и API чата.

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
  // Вилка «от и до» за м², только работы. Одно число здесь показывать нельзя:
  // страница обещает диапазон, и ассистент называет тот же диапазон.
  priceRange: string;
  summary: string;
  includes: string[];
  excludes: string;
};

export type WorkflowStep = {
  title: string;
  result: string;
  document: string;
};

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
