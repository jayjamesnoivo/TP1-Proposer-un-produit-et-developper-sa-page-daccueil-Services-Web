import styles from "./Galerie.module.css";

export default function Galerie() {
  return (
    <div className={styles.page}>

      {/* INTRODUCTION */}

      <section className={styles.hero}>

        <span className={styles.surtitre}>
          MONTREALISTA FC — SAISON 2027
        </span>

        <h1>GALERIE OFFICIELLE</h1>

        <p>
          Découvrez les meilleurs moments de Montrealista FC
          à travers notre galerie de photos.
        </p>

      </section>

      {/* PHOTOS A VENIR */}

      <section className={styles.galerie}>

        <h2>PHOTOS À VENIR</h2>

        <div className={styles.separateur}></div>

        <p>
          Les photos officielles de Montrealista FC seront
          disponibles prochainement.
        </p>

        <p>
          Retrouvez bientôt les meilleurs moments de nos matchs,
          de nos entraînements et de nos événements.
        </p>

        <span className={styles.badge}>
          SAISON 2027
        </span>

      </section>

      {/* DEVISE DU CLUB */}

      <section className={styles.devise}>

        <h2>PASSION. AMBITION. UNITÉ.</h2>

        <p>Un club. Une équipe. Une famille.</p>

      </section>

    </div>
  );
}