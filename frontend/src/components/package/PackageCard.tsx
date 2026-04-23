'use client';

import { useTranslations } from 'next-intl';
import { Package, Place } from '@/lib/types';
import { MapPin, Wallet, Info } from 'lucide-react';
import styles from './PackageCard.module.css';

interface PackageCardProps {
  pkg: Package;
}

const PackageCard = ({ pkg }: PackageCardProps) => {
  const t = useTranslations('place');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.cityBadge}>
          <MapPin size={14} />
          {pkg.city}
        </div>
        <h3 className={styles.title}>Package #{pkg.id}</h3>
      </div>

      <div className={styles.placesList}>
        {pkg.places.map((place, index) => (
          <div key={place.Place_Id} className={styles.placeItem}>
            <div className={styles.placeNumber}>{index + 1}</div>
            <div className={styles.placeInfo}>
              <span className={styles.placeName}>{place.Place_Name}</span>
              <span className={styles.placeCategory}>{place.Category}</span>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <div className={styles.priceInfo}>
          <span className={styles.priceLabel}>Estimated Total</span>
          <span className={styles.priceValue}>{formatPrice(pkg.total_price)}</span>
        </div>
        <button className={styles.detailBtn}>
          <Info size={16} />
          Details
        </button>
      </div>
    </div>
  );
};

export default PackageCard;
