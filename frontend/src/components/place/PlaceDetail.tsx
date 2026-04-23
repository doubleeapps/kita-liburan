'use client';

import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import { Star, MapPin, Tag, Clock, Wallet, Share2, Heart } from 'lucide-react';
import { Place } from '@/lib/types';
import { getPlaceImage } from '@/lib/utils';
import styles from './PlaceDetail.module.css';

const PlaceMap = dynamic(() => import('./PlaceMap'), { 
  ssr: false,
  loading: () => <div className={styles.mapPlaceholder}>Loading Map...</div>
});

interface PlaceDetailProps {
  place: Place;
}

const PlaceDetail = ({ place }: PlaceDetailProps) => {
  const t = useTranslations('place');

  const formatPrice = (price: number) => {
    if (price === 0) return t('free');
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const displayImage = getPlaceImage(place, 1200);

  return (
    <div className={styles.container}>
      {/* ... Hero Section unchanged ... */}
      <div className={styles.hero}>
        <img 
          src={displayImage} 
          alt={place.Place_Name} 
          className={styles.heroImage}
          onError={(e) => {
            (e.target as HTMLImageElement).src = getPlaceImage(place, 1200);
          }}
        />
        <div className={styles.heroOverlay}>
          <div className={styles.heroContent}>
            <div className={styles.badgeRow}>
              <span className={styles.categoryBadge}>
                <Tag size={14} />
                {place.Category}
              </span>
              <span className={styles.cityBadge}>
                <MapPin size={14} />
                {place.City}
              </span>
            </div>
            <h1 className={styles.title}>{place.Place_Name}</h1>
            <div className={styles.ratingRow}>
              <div className={styles.rating}>
                <Star size={20} className={styles.starIcon} fill="currentColor" />
                <span>{place.Rating}</span>
              </div>
              <span className={styles.ratingCount}>(Based on 10,000+ reviews)</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.mainContent}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t('description')}</h2>
            <p className={styles.description}>{place.Description}</p>
          </section>

          <section className={styles.infoCards}>
            <div className={styles.infoCard}>
              <Wallet className={styles.infoIcon} />
              <div>
                <span className={styles.infoLabel}>{t('price')}</span>
                <span className={styles.infoValue}>{formatPrice(place.Price)}</span>
              </div>
            </div>
            <div className={styles.infoCard}>
              <Clock className={styles.infoIcon} />
              <div>
                <span className={styles.infoLabel}>{t('duration')}</span>
                <span className={styles.infoValue}>
                  {place.Time_Minutes ? `${place.Time_Minutes} mins` : 'Flexible'}
                </span>
              </div>
            </div>
          </section>
        </div>

        <aside className={styles.sidebar}>
          <div className={styles.stickyCard}>
            <div className={styles.priceSection}>
              <span className={styles.priceLabel}>Price starting from</span>
              <span className={styles.priceValue}>{formatPrice(place.Price)}</span>
            </div>
            
            <button className={styles.primaryBtn}>Plan a Visit</button>
            <div className={styles.actionBtns}>
              <button className={styles.secondaryBtn}>
                <Heart size={18} />
                <span>Save</span>
              </button>
              <button className={styles.secondaryBtn}>
                <Share2 size={18} />
                <span>Share</span>
              </button>
            </div>

            <div className={styles.locationInfo}>
              <h3 className={styles.sidebarTitle}>{t('location')}</h3>
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${place.Lat},${place.Long}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapLink}
                title="View on Google Maps"
              >
                <div className={styles.mapContainer}>
                  <MapPin size={40} className={styles.mapIcon} />
                  <PlaceMap 
                    lat={place.Lat} 
                    lng={place.Long} 
                    name={place.Place_Name} 
                  />
                  <div className={styles.mapInfo}>
                    <span>{place.City}, Indonesia</span>
                    <p className={styles.coordinates}>
                      Lat: {place.Lat.toFixed(4)}, Long: {place.Long.toFixed(4)}
                    </p>
                    <span className={styles.externalHint}>View on Google Maps ↗</span>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PlaceDetail;
