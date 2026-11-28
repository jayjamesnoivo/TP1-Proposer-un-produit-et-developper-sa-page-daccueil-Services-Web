import { NavLink } from "react-router-dom";
import styles from "./Entete.module.css";

function Entete() {
  const liens = [
    { chemin: "/", titre: "Accueil" },
    { chemin: "/club", titre: "Le club" },
    { chemin: "/effectif", titre: "Effectif" },
    { chemin: "/calendrier", titre: "Calendrier" },
    { chemin: "/statistiques", titre: "Statistiques" },
    { chemin: "/galerie", titre: "Galerie" },
    { chemin: "/partenaires", titre: "Partenaires" },
  ];

  return (
    <header className={styles.header}>

      {/* Barre supérieure */}
      <div className={styles.topBar}>
        <p>Site officiel de Montrealista FC</p>
        <span>Montréal • Québec • Canada</span>
      </div>

      {/* Identité du club */}
      <div className={styles.brandBar}>

        <div className={styles.identity}>
          <img
            src={`${import.meta.env.BASE_URL}images/MontrealistaFC.png`}
            alt="Logo officiel de Montrealista FC"
            className={styles.logo}
          />

          <div className={styles.brandText}>
            <span className={styles.clubName}>
              MONTREALISTA FC
            </span>

            <span className={styles.foundation}>
              Fondé en 2026
            </span>
          </div>
        </div>

        <div className={styles.motto}>
          Passion. Ambition. Unité.
        </div>

      </div>

      {/* Menu de navigation */}
      <nav
        className={styles.navigation}
        aria-label="Navigation principale"
      >
        {liens.map((lien) => (
          <NavLink
            key={lien.chemin}
            to={lien.chemin}
            end={lien.chemin === "/"}
            className={({ isActive }) =>
              isActive ? styles.active : ""
            }
          >
            {lien.titre}
          </NavLink>
        ))}
      </nav>

    </header>
  );
}

export default Entete;