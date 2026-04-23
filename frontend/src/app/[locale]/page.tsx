import { getTranslations } from 'next-intl/server';
import { api } from '@/lib/api';
import { Place, StatsOverview } from '@/lib/types';
import PlaceCard from '@/components/place/PlaceCard';
import { Search, MapPin, Compass, Star } from 'lucide-react';
import styles from './Home.module.css';
import Link from 'next/link';

import HomeSearch from '@/components/home/HomeSearch';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('home');
  const ts = await getTranslations('stats');

  // Fetch data on server
  let popularPlaces: Place[] = [];
  let stats: StatsOverview | null = null;

  try {
    const placesRes = await api.getPlaces({ sort_by: 'rating_desc', limit: 4 });
    popularPlaces = placesRes.data;
    stats = await api.getStats();
  } catch (error) {
    console.error('Failed to fetch home data:', error);
  }

  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <h1 className={styles.title}>{t('hero_title')}</h1>
            <p className={styles.subtitle}>{t('hero_subtitle')}</p>
            
            <HomeSearch 
              locale={locale} 
              placeholder={t('search_placeholder')} 
              buttonText="Search" 
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {stats && (
        <section className={styles.stats}>
          <div className="container">
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <div className={styles.statIcon}><MapPin /></div>
                <div className={styles.statInfo}>
                  <span className={styles.statValue}>{stats.total_places}</span>
                  <span className={styles.statLabel}>{ts('total_places')}</span>
                </div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statIcon}><Compass /></div>
                <div className={styles.statInfo}>
                  <span className={styles.statValue}>{stats.total_cities}</span>
                  <span className={styles.statLabel}>{ts('total_cities')}</span>
                </div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statIcon}><Star /></div>
                <div className={styles.statInfo}>
                  <span className={styles.statValue}>{stats.avg_rating}</span>
                  <span className={styles.statLabel}>{ts('avg_rating')}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Popular Destinations */}
      <section className={styles.popular}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>{t('popular')}</h2>
            <Link href={`/${locale}/explore`} className={styles.viewAll}>View All</Link>
          </div>
          
          <div className={styles.placesGrid}>
            {popularPlaces.map((place) => (
              <PlaceCard key={place.Place_Id} place={place} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
