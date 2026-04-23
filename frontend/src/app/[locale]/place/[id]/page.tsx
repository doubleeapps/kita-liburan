import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { api } from '@/lib/api';
import { Place } from '@/lib/types';
import PlaceDetail from '@/components/place/PlaceDetail';
import PlaceGrid from '@/components/place/PlaceGrid';
import styles from './PlacePage.module.css';

interface PlacePageProps {
  params: Promise<{
    id: string;
    locale: string;
  }>;
}

export async function generateMetadata({ params }: PlacePageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const place: Place = await api.getPlaceDetail(id);
    return {
      title: `${place.Place_Name} - Kita Liburan`,
      description: place.Description.substring(0, 160),
    };
  } catch (error) {
    return {
      title: 'Place Not Found - Kita Liburan',
    };
  }
}

export default async function PlacePage({ params }: PlacePageProps) {
  const { id } = await params;
  const t = await getTranslations('place');
  
  let place: Place;
  let similarPlaces: Place[] = [];

  try {
    const [placeData, similarData] = await Promise.all([
      api.getPlaceDetail(id),
      api.getSimilarPlaces(id, 4)
    ]);
    
    place = placeData;
    similarPlaces = similarData;
  } catch (error) {
    console.error('Failed to fetch place detail:', error);
    notFound();
  }

  return (
    <main className={styles.main}>
      <PlaceDetail place={place} />
      
      {similarPlaces.length > 0 && (
        <section className={styles.similarSection}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>{t('similar')}</h2>
            <PlaceGrid places={similarPlaces} />
          </div>
        </section>
      )}
    </main>
  );
}
