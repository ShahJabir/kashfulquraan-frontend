export interface FeatureCard {
  id: number;
  title: string;
  description?: string;
  image: {
    src: string;
    alt: string;
  };
  cta: {
    text: string;
    href: string;
  };
  bgColor?: string;
}

