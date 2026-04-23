'use client';

import { useTranslations } from 'next-intl';
import { Filter, X } from 'lucide-react';
import styles from './FilterPanel.module.css';

interface FilterPanelProps {
  cities: string[];
  categories: string[];
  filters: {
    city: string;
    category: string;
    minPrice: string;
    maxPrice: string;
    sortBy: string;
  };
  onFilterChange: (name: string, value: string) => void;
  onClearFilters: () => void;
}

const FilterPanel = ({ 
  cities, 
  categories, 
  filters, 
  onFilterChange,
  onClearFilters 
}: FilterPanelProps) => {
  const t = useTranslations('explore');

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <div className={styles.title}>
          <Filter size={18} />
          <h3>{t('filter')}</h3>
        </div>
        <button className={styles.clearBtn} onClick={onClearFilters}>
          <X size={14} />
          <span>Reset</span>
        </button>
      </div>

      <div className={styles.section}>
        <label htmlFor="city">{t('all_cities')}</label>
        <select 
          id="city" 
          value={filters.city} 
          onChange={(e) => onFilterChange('city', e.target.value)}
          className={styles.select}
        >
          <option value="">{t('all_cities')}</option>
          {cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      <div className={styles.section}>
        <label htmlFor="category">{t('all_categories')}</label>
        <select 
          id="category" 
          value={filters.category} 
          onChange={(e) => onFilterChange('category', e.target.value)}
          className={styles.select}
        >
          <option value="">{t('all_categories')}</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className={styles.section}>
        <label>{t('price_range')}</label>
        <div className={styles.priceInputs}>
          <input 
            type="number" 
            placeholder="Min" 
            value={filters.minPrice}
            onChange={(e) => onFilterChange('minPrice', e.target.value)}
            className={styles.input}
          />
          <span>-</span>
          <input 
            type="number" 
            placeholder="Max" 
            value={filters.maxPrice}
            onChange={(e) => onFilterChange('maxPrice', e.target.value)}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.section}>
        <label htmlFor="sortBy">{t('sort_by')}</label>
        <select 
          id="sortBy" 
          value={filters.sortBy} 
          onChange={(e) => onFilterChange('sortBy', e.target.value)}
          className={styles.select}
        >
          <option value="Place_Name">Name</option>
          <option value="Rating">Rating</option>
          <option value="Price">Price</option>
        </select>
      </div>
    </div>
  );
};

export default FilterPanel;
