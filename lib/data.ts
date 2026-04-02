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

// Initial mock data
let testimonials: Testimonial[] = [
  { id: '1', name: 'John Doe', content: 'Amazing experience with this website!' },
];

let pressArticles: PressArticle[] = [
  { id: '1', title: 'Featured in Tech Weekly', link: '#', date: '2024-03-20', source: 'Tech Weekly' },
];

export async function getTestimonials() {
  return testimonials;
}

export async function getPressArticles() {
  return pressArticles;
}

// Functions to update data (would normally interact with a DB)
export async function addTestimonial(testimonial: Testimonial) {
  testimonials.push(testimonial);
}

export async function addPressArticle(article: PressArticle) {
  pressArticles.push(article);
}
