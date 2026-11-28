import styles from "./Effectif.module.css";

const effectif = [
  {
    position: "Gardiens de but",
    joueurs: [
      { nom: "Antonio Plascencia", pays: "Mexique", drapeau: "🇲🇽" },
      { nom: "Kenley Delphin", pays: "Haïti", drapeau: "🇭🇹" },
    ],
  },
  {
    position: "Défenseurs",
    joueurs: [
      { nom: "Adains Joseph", pays: "Haïti", drapeau: "🇭🇹" },
      { nom: "Olivier Garcon", pays: "Haïti", drapeau: "🇭🇹" },
      { nom: "Otmane Elkouchi", pays: "Maroc", drapeau: "🇲🇦" },
      { nom: "Alain Champathip", pays: "Laos", drapeau: "🇱🇦" },
      { nom: "Wilkenson Sanon", pays: "Haïti", drapeau: "🇭🇹" },
      { nom: "Swann Fargeau-Faucon", pays: "Guadeloupe", drapeau: "🇬🇵" },
      { nom: "Guerby Francois", pays: "Haïti", drapeau: "🇭🇹" },
    ],
  },
  {
    position: "Milieux de terrain",
    joueurs: [
      { nom: "Steven Kuoy", pays: "Cambodge", drapeau: "🇰🇭" },
      { nom: "Filipe Figueiredo", pays: "Portugal", drapeau: "🇵🇹" },
      { nom: "Jovany Celestin", pays: "Haïti", drapeau: "🇭🇹" },
      { nom: "Alex Markareh", pays: "Arménie", drapeau: "🇦🇲" },
      { nom: "Leonardo Santos Castela", pays: "Portugal", drapeau: "🇵🇹" },
      { nom: "Imad Ben", pays: "Algérie", drapeau: "🇩🇿" },
      { nom: "Ezechiel Garcia", pays: "République dominicaine", drapeau: "🇩🇴" },
      { nom: "Carlos Max Lopez", pays: "Équateur", drapeau: "🇪🇨" },
    ],
  },
  {
    position: "Attaquants",
    joueurs: [
      {
        nom: "Jeremy-James Noivo",
        pays: "Portugal",
        drapeau: "🇵🇹",
        capitaine: true,
      },
      { nom: "Abraham Lompo", pays: "Burkina Faso", drapeau: "🇧🇫" },
      { nom: "Natanael Paredes-Hernandez", pays: "Guatemala", drapeau: "🇬🇹" },
      { nom: "Aneudy Valerio", pays: "République dominicaine", drapeau: "🇩🇴" },
      { nom: "Jeff Laplante", pays: "Italie / Canada", drapeau: "🇮🇹 🇨🇦" },
      { nom: "Karel Benoit", pays: "Haïti", drapeau: "🇭🇹" },
      { nom: "Ronaldo Jean-Pierre", pays: "Haïti", drapeau: "🇭🇹" },
      { nom: "Christian Solon", pays: "Haïti", drapeau: "🇭🇹" },
    ],
  },
];

export default function Effectif() {
  const totalJoueurs = effectif.reduce(
    (total, groupe) => total + groupe.joueurs.length,
    0
  );

  return (
    <div className={styles.effectif}>
      <section className={styles.hero}>
        <span className={styles.saison}>
          MONTREALISTA FC — SAISON 2027
        </span>

        <h1>NOTRE EFFECTIF 2027</h1>

        <p>
          Découvrez les joueurs qui défendent fièrement les couleurs
          de Montrealista FC. Une équipe multiculturelle, passionnée
          et unie par le football.
        </p>

        <div className={styles.resume}>
          <div className={styles.stat}>
            <strong>{totalJoueurs}</strong>
            <span>Joueurs</span>
          </div>

          {effectif.map((groupe) => (
            <div className={styles.stat} key={groupe.position}>
              <strong>{groupe.joueurs.length}</strong>
              <span>{groupe.position}</span>
            </div>
          ))}
        </div>
      </section>

      <div className={styles.conteneur}>
        {effectif.map((groupe) => (
          <section
            className={styles.groupe}
            key={groupe.position}
          >
            <div className={styles.titreGroupe}>
              <h2>{groupe.position}</h2>

              <span>
                {groupe.joueurs.length} joueurs
              </span>
            </div>

            <div className={styles.grille}>
              {groupe.joueurs.map((joueur) => (
                <article
                  key={joueur.nom}
                  className={`${styles.carte} ${
                    joueur.capitaine ? styles.capitaine : ""
                  }`}
                >
                  {joueur.capitaine && (
                    <span className={styles.badge}>
                      CAPITAINE
                    </span>
                  )}

                  <div className={styles.drapeau}>
                    {joueur.drapeau}
                  </div>

                  <h3>{joueur.nom}</h3>

                  <p className={styles.nationalite}>
                    {joueur.pays}
                  </p>

                  <span className={styles.position}>
                    {groupe.position}
                  </span>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className={styles.devise}>
        <h2>PASSION. AMBITION. UNITÉ.</h2>
        <p>Un club. Une équipe. Une famille.</p>
      </section>
    </div>
  );
}