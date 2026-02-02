export interface Module {
  id: number;
  title: string;
  description: string;
  tags: string[];
}

export interface Review {
  id: number;
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}
