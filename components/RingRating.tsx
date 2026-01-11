import { Circle } from 'lucide-react';

interface RingRatingProps {
  rating: number; // 1-5 scale
  className?: string;
}

export default function RingRating({ rating, className = '' }: RingRatingProps) {
  const filledRings = Math.floor(rating);
  const emptyRings = 5 - filledRings;

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {/* Filled rings */}
      {Array.from({ length: filledRings }, (_, i) => (
        <Circle
          key={`filled-${i}`}
          className="w-4 h-4 fill-ring-gold text-ring-gold"
          aria-hidden="true"
        />
      ))}
      
      {/* Empty rings */}
      {Array.from({ length: emptyRings }, (_, i) => (
        <Circle
          key={`empty-${i}`}
          className="w-4 h-4 text-gray-400"
          aria-hidden="true"
        />
      ))}
      
      <span className="sr-only">{rating} out of 5 rings</span>
    </div>
  );
}