import styles from "./Calendrier.module.css";

const matchs = [
  { date: "6 janvier 2027", heure: "21:30", adversaire: "Atlas MTL", terrain: "EXT" },
  { date: "13 janvier 2027", heure: "22:30", adversaire: "Titan FC", terrain: "DOM" },
  { date: "19 janvier 2027", heure: "22:00", adversaire: "Armo Atleti", terrain: "DOM" },
  { date: "26 janvier 2027", heure: "22:00", adversaire: "FC Aldchwtoon", terrain: "DOM" },
  { date: "3 février 2027", heure: "22:30", adversaire: "YUL FC", terrain: "EXT" },
  { date: "10 février 2027", heure: "21:30", adversaire: "Feaster.ca", terrain: "DOM" },
  { date: "17 février 2027", heure: "22:30", adversaire: "Haboub FC", terrain: "EXT" },
  { date: "23 février 2027", heure: "22:00", adversaire: "KLK FC", terrain: "EXT" },
  { date: "2 mars 2027", heure: "21:00", adversaire: "Frittata FC", terrain: "DOM" },
  { date: "9 mars 2027", heure: "21:00", adversaire: "Kuq E Zi FC", terrain: "DOM" },
  { date: "16 mars 2027", heure: "21:00", adversaire: "Howyadoinnn FC", terrain: "EXT" },
  { date: "23 mars 2027", heure: "22:00", adversaire: "KLK FC", terrain: "DOM" },
  { date: "30 mars 2027", heure: "22:00", adversaire: "YUL FC", terrain: "DOM" },
  { date: "6 avril 2027", heure: "22:00", adversaire: "Kuq E Zi FC", terrain: "EXT" },
];

export default function Calendrier() {
  return (
    <div className={styles.calendrier}>

      <section className={styles.hero}>
        <span>MONTREALISTA FC — SAISON 2027</span>

        <h1>CALENDRIER DES MATCHS</h1>

        <p>
          Retrouvez toutes les rencontres de Montrealista FC.
        </p>
      </section>

      <section className={styles.section}>

        <h2>SAISON HIVERNALE 7V7</h2>

        <div className={styles.separateur}></div>

        <p className={styles.description}>
          Ligue de soccer amateur du Québec — LSAQ
          <br />
          Centre multisports de Rosemère
          <br />
          Du 6 janvier au 6 avril 2027
        </p>

        <div className={styles.resume}>

          <div>
            <strong>14</strong>
            <span>Matchs</span>
          </div>

          <div>
            <strong>8</strong>
            <span>Domicile</span>
          </div>

          <div>
            <strong>6</strong>
            <span>Extérieur</span>
          </div>

        </div>

        <div className={styles.tableauConteneur}>

          <table className={styles.tableau}>

            <thead>
              <tr>
                <th>Journée</th>
                <th>Date</th>
                <th>Heure</th>
                <th>Adversaire</th>
                <th>Terrain</th>
                <th>Résultat</th>
              </tr>
            </thead>

            <tbody>

              {matchs.map((match, index) => (
                <tr key={index}>

                  <td>{index + 1}</td>

                  <td>{match.date}</td>

                  <td>{match.heure}</td>

                  <td className={styles.adversaire}>
                    {match.adversaire}
                  </td>

                  <td>
                    <span
                      className={
                        match.terrain === "DOM"
                          ? styles.domicile
                          : styles.exterieur
                      }
                    >
                      {match.terrain}
                    </span>
                  </td>

                  <td className={styles.resultat}>
                    À venir
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

        <p className={styles.note}>
          DOM : Domicile | EXT : Extérieur
        </p>

        <a
          href="https://lsaquebec.ca/team/montrealista-fc"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.bouton}
        >
          CONSULTER LE CALENDRIER OFFICIEL
        </a>

      </section>

      <section className={styles.ete}>

        <h2>SAISON ESTIVALE 11V11</h2>

        <div className={styles.separateur}></div>

        <h3>CALENDRIER À VENIR</h3>

        <p>
          Le calendrier de la saison estivale 2027
          sera disponible prochainement.
        </p>

      </section>

    </div>
  );
}