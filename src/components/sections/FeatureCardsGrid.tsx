import { FeatureCard as FeatureCardType } from '@/types/feature';
import { FeatureCard } from '@/components/cards/FeatureCard';

interface FeatureCardsGridProps {
  cards: FeatureCardType[];
  title?: string;
  className?: string;
}

export function FeatureCardsGrid({ cards, title, className = '' }: FeatureCardsGridProps) {
  return (
    <section className={`${className}`}>
      {title && (
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
          {title}
        </h2>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
        {cards.map((card) => (
          <FeatureCard 
            key={card.id} 
            card={card}
            className="h-full"
          />
        ))}
      </div>
    </section>
  );
}