import styles from "./Partenaires.module.css";

const partenaires = [
  {
    nom: "Japon Rolls",
    categorie: "RESTAURATION",
    description:
      "Restaurant spécialisé dans les sushis et la cuisine japonaise. Fier partenaire de Montrealista FC pour la saison 2027.",
    adresse: "148A, rue Notre-Dame, Repentigny, Québec",
  },
  {
    nom: "514 Auto Lab",
    categorie: "ESTHÉTIQUE AUTOMOBILE",
    description:
      "Entreprise spécialisée dans l'esthétique automobile, les films de protection PPF, les vitres teintées et les traitements céramiques.",
  },
  {
    nom: "Cazeaucéramik",
    categorie: "CONSTRUCTION ET RÉNOVATION",
    description:
      "Entreprise spécialisée dans la pose de carrelage et de céramique.",
  },
];

export default function Partenaires() {
  return (
    <div className={styles.page}>

      {/* INTRODUCTION */}

      <section className={styles.hero}>

        <span className={styles.surtitre}>
          MONTREALISTA FC — SAISON 2027
        </span>

        <h1>NOS PARTENAIRES OFFICIELS</h1>

        <p>
          Ensemble, nous contribuons au développement et
          à la réussite de Montrealista FC.
        </p>

      </section>

      {/* PRESENTATION DES PARTENAIRES */}

      <section className={styles.section}>

        <h2>ILS NOUS FONT CONFIANCE</h2>

        <div className={styles.separateur}></div>

        <p className={styles.description}>
          Montrealista FC est fier de collaborer avec des
          entreprises qui partagent notre passion, notre
          ambition et nos valeurs.
        </p>

        <div className={styles.grille}>

          {partenaires.map((partenaire) => (
            <article
              className={styles.carte}
              key={partenaire.nom}
            >

              <span className={styles.badge}>
                PARTENAIRE OFFICIEL
              </span>

              <h3>{partenaire.nom}</h3>

              <span className={styles.categorie}>
                {partenaire.categorie}
              </span>

              <div className={styles.ligne}></div>

              <p>{partenaire.description}</p>

              {partenaire.adresse && (
                <p className={styles.adresse}>
                  {partenaire.adresse}
                </p>
              )}

              <span className={styles.saison}>
                SAISON 2027
              </span>

            </article>
          ))}

        </div>

      </section>

      {/* REMERCIEMENTS */}

      <section className={styles.remerciements}>

        <h2>MERCI POUR VOTRE SOUTIEN</h2>

        <div className={styles.separateur}></div>

        <p>
          Montrealista FC tient à remercier chaleureusement
          ses partenaires officiels pour leur confiance,
          leur engagement et leur soutien.
        </p>

        <p>
          Votre contribution participe directement au
          développement de notre club et à la réalisation
          de nos ambitions sportives.
        </p>

        <h3>ENSEMBLE, ALLONS PLUS LOIN.</h3>

      </section>

      {/* DEVENIR PARTENAIRE */}

      <section className={styles.recrutement}>

        <h2>DEVENEZ PARTENAIRE</h2>

        <div className={styles.separateur}></div>

        <p className={styles.description}>
          Vous êtes une entreprise et vous souhaitez
          soutenir un club de soccer amateur ambitieux
          et en plein développement à Montréal ?
        </p>

        <div className={styles.grilleAvantages}>

          <article className={styles.avantage}>
            <h3>VISIBILITÉ</h3>

            <p>
              Faites connaître votre entreprise auprès
              de notre communauté sportive.
            </p>
          </article>

          <article className={styles.avantage}>
            <h3>RÉSEAUX SOCIAUX</h3>

            <p>
              Développez votre visibilité grâce aux
              publications officielles du club.
            </p>
          </article>

          <article className={styles.avantage}>
            <h3>COMMUNAUTÉ</h3>

            <p>
              Soutenez une équipe multiculturelle,
              passionnée et ambitieuse.
            </p>
          </article>

          <article className={styles.avantage}>
            <h3>COLLABORATION</h3>

            <p>
              Construisons ensemble un partenariat
              adapté à vos objectifs.
            </p>
          </article>

        </div>

        <div className={styles.contact}>

          <h3>INTÉRESSÉ PAR UN PARTENARIAT ?</h3>

          <p>
            Contactez Montrealista FC directement
            sur ses réseaux sociaux pour discuter
            des possibilités de collaboration.
          </p>

        </div>

      </section>

      {/* DEVISE DU CLUB */}

      <section className={styles.devise}>

        <h2>PASSION. AMBITION. UNITÉ.</h2>

        <p>Un club. Une équipe. Une famille.</p>

      </section>

    </div>
  );
}