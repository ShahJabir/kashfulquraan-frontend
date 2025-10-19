export type FeatureItem = {
  label: string;
  className: string;
  icon?: React.ReactNode;
};

export interface FeaturesProps {
  items?: FeatureItem[];
}