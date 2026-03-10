export interface NavLink {
  label: string;
  href: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  location: string;
  rating: number;
  category: string;
}

export interface Feature {
  iconName: string;
  title: string;
  body: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}
