export interface Customer {
  id: string;
  name: string;
  company: string;
  title: string;
  email: string;
  location: string;
  value: 'High' | 'Medium' | 'Low';
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  tags: string[];
  ltv: string;
  disc: {
    d: number;
    i: number;
    s: number;
    c: number;
  };
  lifestyle: string[];
  healthSummary: string;
  responseSpeed: string;
  preferredChannel: string;
  activeTime: string;
  avatar?: string;
}

export interface Interaction {
  id: string;
  customerId: string;
  customerName: string;
  company: string;
  type: 'Voice Call' | 'Meeting' | 'Email' | 'Contract';
  date: string;
  time: string;
  summary: string;
  tags: string[];
  priority?: 'High' | 'Normal';
  transcript?: string;
  audioUrl?: string;
}

export interface Script {
  id: string;
  category: 'Opening' | 'Product' | 'Objection' | 'Closing';
  title: string;
  description: string;
  content: string;
  tags?: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'Meeting' | 'Follow-up';
  status: 'Pending' | 'Completed';
  client?: string;
  clientAvatar?: string;
}
