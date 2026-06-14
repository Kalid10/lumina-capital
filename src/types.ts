export interface Service {
  id: string;
  num: string;
  title: string;
  description: string;
  details: string[];
}

export interface ContactFormState {
  name: string;
  company: string;
  email: string;
  service: string;
  message: string;
}

export interface MarketMetrics {
  label: string;
  value: string;
  growth?: string;
  source?: string;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  roleType: "board" | "advisor";
  indexStr: string;
  academic: string;
  bio: string;
  focus: string;
  history: string;
  initials: string;
}
