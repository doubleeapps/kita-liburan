import { Place } from '@/lib/types';
import PlaceCard from './PlaceCard';
import styles from './PlaceGrid.module.css';

interface PlaceGridProps {
  places: Place[];
}

const PlaceGrid = ({ places }: PlaceGridProps) => {
  return (
    <div className={styles.grid}>
      {places.map((place) => (
        <PlaceCard key={place.Place_Id} place={place} />
      ))}
    </div>
  );
};

export default PlaceGrid;
