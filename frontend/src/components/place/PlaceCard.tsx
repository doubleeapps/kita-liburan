'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Star, MapPin, Tag } from 'lucide-react';
import { Place } from '@/lib/types';
import { getPlaceImage } from '@/lib/utils';
import styles from './PlaceCard.module.css';

interface PlaceCardProps {
  place: Place;
}

const PlaceCard = ({ place }: PlaceCardProps) => {
  const locale = useLocale();
  const t = useTranslations('place');

  // Map category to CSS class for gradient
  const getCategoryClass = (category: string) => {
    switch (category.toLowerCase().trim()) {
      case 'budaya': return 'grad-culture';
      case 'taman hiburan': return 'grad-amusement';
      case 'cagar alam': return 'grad-nature';
      case 'bahari': return 'grad-marine';
      case 'pusat perbelanjaan': return 'grad-shopping';
      case 'tempat ibadah': return 'grad-worship';
      default: return '';
    }
  };

  const formatPrice = (price: number) => {
    if (price === 0) return t('free');
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const displayImage = getPlaceImage(place, 800);

  return (
    <Link href={`/${locale}/place/${place.Place_Id}`} className={styles.card}>
      <div className={styles.imageContainer}>
        <img 
          src={displayImage} 
          alt={place.Place_Name} 
          className={styles.image}
          onError={(e) => {
            (e.target as HTMLImageElement).src = getPlaceImage(place, 800);
          }}
        />
        <div className={styles.categoryBadge}>
          <Tag size={12} />
          {place.Category}
        </div>
      </div>
      
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{place.Place_Name}</h3>
          <div className={styles.rating}>
            <Star size={14} className={styles.starIcon} fill="currentColor" />
            <span>{place.Rating}</span>
          </div>
        </div>
        
        <div className={styles.location}>
          <MapPin size={14} />
          <span>{place.City}</span>
        </div>
        
        <p className={styles.description}>{place.Description}</p>
        
        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(place.Price)}</span>
          <span className={styles.viewLink}>View Details →</span>
        </div>
      </div>
    </Link>
  );
};

export default PlaceCard;
