'use client';

import { useState, useEffect, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { Search, Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { api } from '@/lib/api';
import { Place, PlacesResponse } from '@/lib/types';
import PlaceGrid from '@/components/place/PlaceGrid';
import FilterPanel from '@/components/place/FilterPanel';
import styles from './Explore.module.css';

const ExplorePage = () => {
  const t = useTranslations('explore');
  const tHome = useTranslations('home');
  const searchParams = useSearchParams();
  
  const [places, setPlaces] = useState<Place[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    category: searchParams.get('category') || '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'Rating',
  });

  // Fetch cities and categories once
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        const [citiesData, categoriesData] = await Promise.all([
          api.getCities(),
          api.getCategories()
        ]);
        setCities(citiesData);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Failed to fetch metadata:', error);
      }
    };
    fetchMetadata();
  }, []);

  const fetchPlaces = useCallback(async (currentPage: number) => {
    setLoading(true);
    try {
      const response: PlacesResponse = await api.getPlaces({
        search: searchQuery || undefined,
        city: filters.city || undefined,
        category: filters.category || undefined,
        min_price: filters.minPrice || undefined,
        max_price: filters.maxPrice || undefined,
        sort_by: filters.sortBy || undefined,
        page: currentPage,
        limit: 12,
      });
      
      setPlaces(response.data);
      setTotal(response.total);
      setTotalPages(response.total_pages);
    } catch (error) {
      console.error('Failed to fetch places:', error);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, filters]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1);
      fetchPlaces(1);
    }, 500); // Debounce search/filter changes

    return () => clearTimeout(timer);
  }, [searchQuery, filters, fetchPlaces]);

  const handleFilterChange = (name: string, value: string) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      city: '',
      category: '',
      minPrice: '',
      maxPrice: '',
      sortBy: 'Rating',
    });
    setSearchQuery('');
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    fetchPlaces(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('title')}</h1>
        <div className={styles.searchWrapper}>
          <Search className={styles.searchIcon} size={20} />
          <input 
            type="text" 
            placeholder={tHome('search_placeholder')}
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </header>

      <div className={styles.content}>
        <aside className={styles.sidebar}>
          <FilterPanel 
            cities={cities}
            categories={categories}
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </aside>

        <main className={styles.main}>
          <div className={styles.resultsInfo}>
            <p>
              {loading ? '...' : total} {t('title')} found
            </p>
          </div>

          {loading && page === 1 ? (
            <div className={styles.loadingState}>
              <Loader2 className={styles.spinner} size={48} />
              <p>Loading destinations...</p>
            </div>
          ) : places.length > 0 ? (
            <>
              <PlaceGrid places={places} />
              
              {totalPages > 1 && (
                <div className={styles.pagination}>
                  <button 
                    disabled={page === 1} 
                    onClick={() => handlePageChange(page - 1)}
                    className={styles.pageBtn}
                  >
                    Previous
                  </button>
                  <span className={styles.pageInfo}>
                    Page {page} of {totalPages}
                  </span>
                  <button 
                    disabled={page === totalPages} 
                    onClick={() => handlePageChange(page + 1)}
                    className={styles.pageBtn}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className={styles.emptyState}>
              <h3>{t('no_results')}</h3>
              <p>Try adjusting your filters or search query.</p>
              <button className={styles.resetBtn} onClick={handleClearFilters}>
                Reset All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ExplorePage;
