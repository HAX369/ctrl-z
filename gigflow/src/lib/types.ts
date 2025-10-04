export type UserRole = "client" | "freelancer" | "guide";

export interface User {
  id: string;
  role: UserRole;
  email: string;
  name: string;
  location?: string;
  createdAt: string;
}

export interface PortfolioItem {
  title: string;
  url: string;
}

export interface FreelancerProfile {
  id: string;
  userId: string;
  title?: string;
  bio?: string;
  skills: string[];
  hourlyRateINR?: number;
  portfolio: PortfolioItem[];
  ratingAverage?: number;
  ratingCount?: number;
}

export type ProjectStatus =
  | "draft"
  | "active"
  | "in_review"
  | "completed"
  | "cancelled";

export interface Project {
  id: string;
  title: string;
  description: string;
  clientId: string;
  freelancerId: string;
  budgetINR: number;
  agreementId?: string;
  status: ProjectStatus;
  createdAt: string;
  ratingByClient?: number;
}

export type AgreementStatus = "draft" | "signed" | "in_progress" | "completed";

export interface Agreement {
  id: string;
  projectId: string;
  clientId: string;
  freelancerId: string;
  title: string;
  scope: string;
  deliverables: string[];
  milestones: Array<{ name: string; amountINR: number; dueDate?: string; done?: boolean }>;
  totalBudgetINR: number;
  documentation: string;
  status: AgreementStatus;
  createdAt: string;
}

export interface Review {
  id: string;
  projectId: string;
  reviewerId: string; // usually client
  revieweeId: string; // usually freelancer
  rating: number; // 1-5
  comment?: string;
  createdAt: string;
}

export interface Session {
  id: string;
  userId: string;
  createdAt: string;
}
