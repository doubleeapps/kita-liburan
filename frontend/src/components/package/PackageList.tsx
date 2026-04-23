import { Package } from '@/lib/types';
import PackageCard from './PackageCard';
import styles from './PackageList.module.css';

interface PackageListProps {
  packages: Package[];
}

const PackageList = ({ packages }: PackageListProps) => {
  return (
    <div className={styles.list}>
      {packages.map((pkg) => (
        <PackageCard key={pkg.id} pkg={pkg} />
      ))}
    </div>
  );
};

export default PackageList;
