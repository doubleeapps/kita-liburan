'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import styles from '@/app/[locale]/Home.module.css';

interface HomeSearchProps {
  locale: string;
  placeholder: string;
  buttonText: string;
}

const HomeSearch = ({ locale, placeholder, buttonText }: HomeSearchProps) => {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (query.trim()) {
      router.push(`/${locale}/explore?search=${encodeURIComponent(query.trim())}`);
    } else {
      router.push(`/${locale}/explore`);
    }
  };

  return (
    <form className={styles.searchBar} onSubmit={handleSearch}>
      <div className={styles.searchInputWrapper}>
        <Search className={styles.searchIcon} size={20} />
        <input 
          type="text" 
          placeholder={placeholder} 
          className={styles.searchInput}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary">{buttonText}</button>
    </form>
  );
};

export default HomeSearch;
