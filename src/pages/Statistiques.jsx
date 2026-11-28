import { useState } from "react";
import styles from "./Statistiques.module.css";

const joueurs = [
  { nom: "Antonio Plascencia", position: "GDB" },
  { nom: "Kenley Delphin", position: "GDB" },

  { nom: "Adains Joseph", position: "DEF" },
  { nom: "Olivier Garcon", position: "DEF" },
  { nom: "Otmane Elkouchi", position: "DEF" },
  { nom: "Alain Champathip", position: "DEF" },
  { nom: "Wilkenson Sanon", position: "DEF" },
  { nom: "Swann Fargeau-Faucon", position: "DEF" },
  { nom: "Guerby Francois", position: "DEF" },

  { nom: "Steven Kuoy", position: "MIL" },
  { nom: "Filipe Figueiredo", position: "MIL" },
  { nom: "Jovany Celestin", position: "MIL" },
  { nom: "Alex Markareh", position: "MIL" },
  { nom: "Leonardo Santos Castela", position: "MIL" },
  { nom: "Imad Ben", position: "MIL" },
  { nom: "Ezechiel Garcia", position: "MIL" },
  { nom: "Carlos Max Lopez", position: "MIL" },

  { nom: "Jeremy-James Noivo", position: "ATT", capitaine: true },
  { nom: "Abraham Lompo", position: "ATT" },
  { nom: "Natanael Paredes-Hernandez", position: "ATT" },
  { nom: "Aneudy Valerio", position: "ATT" },
  { nom: "Jeff Laplante", position: "ATT" },
  { nom: "Karel Benoit", position: "ATT" },
  { nom: "Ronaldo Jean-Pierre", position: "ATT" },
  { nom: "Christian Solon", position: "ATT" },
];

const statistiquesCollectives = {
  hiver: {
    victoires: 0,
    nuls: 0,
    defaites: 0,
    butsMarques: 0,
    butsEncaisses: 0,
  },

  ete: {
    victoires: 0,
    nuls: 0,
    defaites: 0,
    butsMarques: 0,
    butsEncaisses: 0,
  },
};

const statistiquesIndividuelles = {
  hiver: joueurs.map((joueur) => ({
    ...joueur,
    matchs: 0,
    buts: 0,
    passes: 0,
    jaunes: 0,
    rouges: 0,
  })),

  ete: joueurs.map((joueur) => ({
    ...joueur,
    matchs: 0,
    buts: 0,
    passes: 0,
    jaunes: 0,
    rouges: 0,
  })),
};

export default function Statistiques() {
  const [saison, setSaison] = useState("hiver");

  const equipe = statistiquesCollectives[saison];
  const effectif = statistiquesIndividuelles[saison];

  const matchsJoues =
    equipe.victoires + equipe.nuls + equipe.defaites;

  const difference =
    equipe.butsMarques - equipe.butsEncaisses;

  const points =
    equipe.victoires * 3 + equipe.nuls;

  const bilan = [
    { titre: "Matchs joués", valeur: matchsJoues },
    { titre: "Victoires", valeur: equipe.victoires },
    { titre: "Matchs nuls", valeur: equipe.nuls },
    { titre: "Défaites", valeur: equipe.defaites },
    { titre: "Buts marqués", valeur: equipe.butsMarques },
    { titre: "Buts encaissés", valeur: equipe.butsEncaisses },
    { titre: "Différence de buts", valeur: difference },
    { titre: "Points", valeur: points },
  ];

  const classement = (categorie) =>
    [...effectif]
      .filter((joueur) => joueur[categorie] > 0)
      .sort((a, b) => b[categorie] - a[categorie])
      .slice(0, 5);

  const classements = [
    {
      titre: "MEILLEURS BUTEURS",
      categorie: "buts",
    },
    {
      titre: "MEILLEURS PASSEURS",
      categorie: "passes",
    },
    {
      titre: "MATCHS DISPUTÉS",
      categorie: "matchs",
    },
  ];

  return (
    <div className={styles.page}>

      {/* INTRODUCTION */}

      <section className={styles.hero}>
        <span>MONTREALISTA FC — SAISON 2027</span>

        <h1>STATISTIQUES</h1>

        <p>
          Retrouvez les performances collectives et individuelles
          de Montrealista FC tout au long de la saison.
        </p>
      </section>

      {/* SELECTION DE LA SAISON */}

      <section className={styles.selection}>

        <button
          type="button"
          aria-pressed={saison === "hiver"}
          className={`${styles.bouton} ${
            saison === "hiver" ? styles.actif : ""
          }`}
          onClick={() => setSaison("hiver")}
        >
          HIVER 2027 — 7V7
        </button>

        <button
          type="button"
          aria-pressed={saison === "ete"}
          className={`${styles.bouton} ${
            saison === "ete" ? styles.actif : ""
          }`}
          onClick={() => setSaison("ete")}
        >
          ÉTÉ 2027 — 11V11
        </button>

      </section>

      {/* STATISTIQUES COLLECTIVES */}

      <section className={styles.section}>

        <h2>STATISTIQUES COLLECTIVES</h2>

        <div className={styles.separateur}></div>

        <p className={styles.description}>
          {saison === "hiver"
            ? "LSAQ — Saison hivernale 7V7"
            : "Saison estivale 11V11"}
        </p>

        <div className={styles.grille}>

          {bilan.map((stat) => (
            <article
              className={styles.carte}
              key={stat.titre}
            >
              <strong>{stat.valeur}</strong>
              <span>{stat.titre}</span>
            </article>
          ))}

        </div>

      </section>

      {/* STATISTIQUES INDIVIDUELLES */}

      <section className={styles.section}>

        <h2>STATISTIQUES INDIVIDUELLES</h2>

        <div className={styles.separateur}></div>

        <p className={styles.description}>
          Performances des joueurs de Montrealista FC.
        </p>

        <div className={styles.tableauConteneur}>

          <table className={styles.tableau}>

            <thead>
              <tr>
                <th>Joueur</th>
                <th>Position</th>
                <th>MJ</th>
                <th>Buts</th>
                <th>Passes</th>
                <th>Jaunes</th>
                <th>Rouges</th>
              </tr>
            </thead>

            <tbody>

              {effectif.map((joueur) => (
                <tr key={joueur.nom}>

                  <td className={styles.nom}>
                    {joueur.nom}

                    {joueur.capitaine && (
                      <span className={styles.capitaine}>
                        C
                      </span>
                    )}
                  </td>

                  <td>
                    <span className={styles.position}>
                      {joueur.position}
                    </span>
                  </td>

                  <td>{joueur.matchs}</td>
                  <td>{joueur.buts}</td>
                  <td>{joueur.passes}</td>
                  <td>{joueur.jaunes}</td>
                  <td>{joueur.rouges}</td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

        <p className={styles.note}>
          MJ : Matchs joués | GDB : Gardien de but |
          DEF : Défenseur | MIL : Milieu |
          ATT : Attaquant | C : Capitaine
        </p>

      </section>

      {/* CLASSEMENTS INDIVIDUELS */}

      <section className={styles.classements}>

        <h2>CLASSEMENTS INDIVIDUELS</h2>

        <div className={styles.separateur}></div>

        <div className={styles.grilleClassements}>

          {classements.map((groupe) => (
            <article
              className={styles.carteClassement}
              key={groupe.categorie}
            >

              <h3>{groupe.titre}</h3>

              {classement(groupe.categorie).length === 0 ? (

                <p>Aucune statistique disponible pour le moment.</p>

              ) : (

                <ol className={styles.listeClassement}>

                  {classement(groupe.categorie).map((joueur) => (
                    <li key={joueur.nom}>
                      <span>{joueur.nom}</span>
                      <strong>
                        {joueur[groupe.categorie]}
                      </strong>
                    </li>
                  ))}

                </ol>

              )}

            </article>
          ))}

        </div>

      </section>

      {/* SITE OFFICIEL */}

      <section className={styles.ligue}>

        <h2>STATISTIQUES OFFICIELLES</h2>

        <div className={styles.separateur}></div>

        <p>
          Retrouvez également les statistiques et les résultats
          officiels de Montrealista FC sur le site de la LSAQ.
        </p>

        <a
          href="https://lsaquebec.ca/team/montrealista-fc"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.lien}
        >
          CONSULTER LES STATISTIQUES LSAQ
        </a>

      </section>

    </div>
  );
}