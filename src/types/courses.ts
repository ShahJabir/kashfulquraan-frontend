export interface Course {
  id: string;
  title: string;
  categories: string[];
  isAdmissionOpen: boolean;
  description?: string;
  image?: string;
  slug: string;
}
