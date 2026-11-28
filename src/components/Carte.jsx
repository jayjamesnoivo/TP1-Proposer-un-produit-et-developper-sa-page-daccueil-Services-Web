import { Link } from "react-router-dom";
import styles from "./Carte.module.css";

function Carte({ image, titre, description, alt, lien }) {
  return (
    <article className={styles.carte}>

      <div className={styles.imageConteneur}>
        <img
          src={image}
          alt={alt}
          className={styles.image}
        />
      </div>

      <div className={styles.contenu}>

        <h3>{titre}</h3>

        <p>{description}</p>

        {lien && (
          <Link
            to={lien}
            className={styles.bouton}
          >
            DÉCOUVRIR
          </Link>
        )}

      </div>

    </article>
  );
}

export default Carte;