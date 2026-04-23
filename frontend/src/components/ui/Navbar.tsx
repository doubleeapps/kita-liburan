'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Compass, Package, Home, Globe } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const t = useTranslations('nav');
  const locale = useLocale();

  const toggleLocale = () => {
    const newLocale = locale === 'id' ? 'en' : 'id';
    const currentPath = window.location.pathname;
    const newPath = currentPath.replace(`/${locale}`, `/${newLocale}`);
    window.location.href = newPath;
  };

  return (
    <nav className={styles.navbar}>
      <div className="container">
        <div className={styles.navContent}>
          <Link href={`/${locale}`} className={styles.logo}>
            🏝️ <span>Kita Liburan</span>
          </Link>

          <div className={styles.links}>
            <Link href={`/${locale}`} className={styles.navLink}>
              <Home size={18} />
              {t('home')}
            </Link>
            <Link href={`/${locale}/explore`} className={styles.navLink}>
              <Compass size={18} />
              {t('explore')}
            </Link>
            <Link href={`/${locale}/packages`} className={styles.navLink}>
              <Package size={18} />
              {t('packages')}
            </Link>
          </div>

          <button onClick={toggleLocale} className={styles.langToggle}>
            <Globe size={18} />
            <span>{locale.toUpperCase()}</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
