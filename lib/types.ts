export interface Testimonial {
  id: string;
  name: string;
  content: string;
  company?: string;
  avatar?: string;
}

export interface PressArticle {
  id: string;
  title: string;
  link: string;
  date: string;
  source: string;
}

export interface ApiResponse {
  testimonials: Testimonial[];
  articles: PressArticle[];
}
