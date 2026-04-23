'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { MapPin, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';
import { Package } from '@/lib/types';
import PackageList from '@/components/package/PackageList';
import styles from './Packages.module.css';

const PackagesPage = () => {
  const t = useTranslations('nav');
  const [packages, setPackages] = useState<Package[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const citiesData = await api.getCities();
        setCities(citiesData);
      } catch (error) {
        console.error('Failed to fetch cities:', error);
      }
    };
    fetchMetadata();
  }, []);

  useEffect(() => {
    const fetchPackages = async () => {
      setLoading(true);
      try {
        const data = await api.getPackages(selectedCity || undefined);
        setPackages(data);
      } catch (error) {
        console.error('Failed to fetch packages:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, [selectedCity]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('packages')}</h1>
        <p className={styles.subtitle}>
          Carefully curated travel packages to help you make the most of your trip.
        </p>

        <div className={styles.filterWrapper}>
          <div className={styles.cityTabs}>
            <button 
              className={`${styles.cityTab} ${!selectedCity ? styles.active : ''}`}
              onClick={() => setSelectedCity('')}
            >
              All Cities
            </button>
            {cities.map(city => (
              <button 
                key={city}
                className={`${styles.cityTab} ${selectedCity === city ? styles.active : ''}`}
                onClick={() => setSelectedCity(city)}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className={styles.main}>
        {loading ? (
          <div className={styles.loadingState}>
            <Loader2 className={styles.spinner} size={48} />
            <p>Fetching amazing packages...</p>
          </div>
        ) : packages.length > 0 ? (
          <PackageList packages={packages} />
        ) : (
          <div className={styles.emptyState}>
            <h3>No packages found</h3>
            <p>We couldn't find any packages for the selected city.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default PackagesPage;
