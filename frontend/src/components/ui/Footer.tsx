import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.left}>
            <span className={styles.logo}>🏝️ Kita Liburan</span>
            <p className={styles.description}>
              Explore the beauty of Indonesia with our curated recommendations.
            </p>
          </div>
          <div className={styles.right}>
            <p>© 2024 Kita Liburan. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
