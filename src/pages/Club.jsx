import { Link } from "react-router-dom";
import styles from "./Club.module.css";

function Club() {
    return (
        <div className={styles.pageClub}>

            {/* PRÉSENTATION PRINCIPALE */}

            <section className={styles.hero}>

                <span className={styles.surtitre}>
                    DEPUIS 2026 • MONTRÉAL, CANADA
                </span>

                <h1>NOTRE CLUB</h1>

                <h2>PASSION. AMBITION. UNITÉ.</h2>

                <p>
                    Montrealista FC est bien plus qu'une équipe de soccer.
                    C'est un club qui rassemble des joueurs passionnés,
                    unis par une même ambition et une identité commune.
                </p>

            </section>

            {/* HISTOIRE DU CLUB */}

            <section className={styles.histoire}>

                <h2>NOTRE HISTOIRE</h2>

                <div className={styles.separateur}></div>

                <p>
                    Fondé en 2026 à Montréal, au Québec, Montrealista FC
                    est un club de soccer amateur créé avec la volonté
                    de rassembler des joueurs passionnés provenant de
                    différentes cultures et nationalités.
                </p>

                <p>
                    Le club souhaite construire une équipe compétitive,
                    organisée et ambitieuse, capable de représenter
                    fièrement ses couleurs sur le terrain.
                </p>

                <p>
                    La saison 2027 marque le début d'un nouveau chapitre
                    pour Montrealista FC, avec une participation aux
                    compétitions hivernales et estivales.
                </p>

            </section>

            {/* IDENTITÉ DU CLUB */}

            <section className={styles.identite}>

                <h2>NOTRE IDENTITÉ</h2>

                <div className={styles.separateur}></div>

                <img
                    src={`${import.meta.env.BASE_URL}images/MontrealistaFC.png`}
                    alt="Logo officiel de Montrealista FC"
                    className={styles.logo}
                />

                <div className={styles.grilleIdentite}>

                    <article className={styles.carteIdentite}>
                        <h3>NOM OFFICIEL</h3>
                        <p>Montrealista Football Club</p>
                    </article>

                    <article className={styles.carteIdentite}>
                        <h3>FONDATION</h3>
                        <p>2026</p>
                    </article>

                    <article className={styles.carteIdentite}>
                        <h3>VILLE</h3>
                        <p>Montréal, Québec, Canada</p>
                    </article>

                    <article className={styles.carteIdentite}>
                        <h3>COULEURS OFFICIELLES</h3>

                        <div className={styles.couleurs}>
                            <span className={styles.vert}></span>
                            <span className={styles.blanc}></span>
                            <span className={styles.dore}></span>
                        </div>

                        <p>Vert, blanc et doré</p>
                    </article>

                    <article className={styles.carteIdentite}>
                        <h3>DEVISE OFFICIELLE</h3>
                        <p>Passion. Ambition. Unité.</p>
                    </article>

                    <article className={styles.carteIdentite}>
                        <h3>CATÉGORIE</h3>
                        <p>Soccer amateur</p>
                    </article>

                </div>

            </section>

            {/* SIGNIFICATION DU LOGO */}

            <section className={styles.symbole}>

                <h2>NOTRE EMBLÈME</h2>

                <div className={styles.separateur}></div>

                <p>
                    Le logo de Montrealista FC représente l'identité
                    montréalaise du club et son attachement à ses racines.
                </p>

                <div className={styles.grilleValeurs}>

                    <article className={styles.carteValeur}>
                        <h3>MTL</h3>
                        <p>
                            Un monogramme représentant la ville de Montréal.
                        </p>
                    </article>

                    <article className={styles.carteValeur}>
                        <h3>FLEUR DE LYS</h3>
                        <p>
                            Un symbole de notre identité québécoise.
                        </p>
                    </article>

                    <article className={styles.carteValeur}>
                        <h3>SAINT-LAURENT</h3>
                        <p>
                            Les vagues représentent le fleuve Saint-Laurent.
                        </p>
                    </article>

                    <article className={styles.carteValeur}>
                        <h3>2026</h3>
                        <p>
                            L'année officielle de fondation du club.
                        </p>
                    </article>

                </div>

            </section>

            {/* MISSION ET VALEURS */}

            <section className={styles.mission}>

                <h2>NOTRE MISSION ET NOS VALEURS</h2>

                <div className={styles.separateur}></div>

                <p>
                    Notre mission est de développer un environnement
                    sportif compétitif, respectueux et inclusif,
                    permettant à chaque joueur de contribuer au succès
                    collectif du club.
                </p>

                <div className={styles.grilleValeurs}>

                    <article className={styles.carteValeur}>
                        <h3>PASSION</h3>
                        <p>
                            Jouer avec détermination et amour du football.
                        </p>
                    </article>

                    <article className={styles.carteValeur}>
                        <h3>AMBITION</h3>
                        <p>
                            Progresser continuellement et viser
                            les meilleurs résultats possibles.
                        </p>
                    </article>

                    <article className={styles.carteValeur}>
                        <h3>UNITÉ</h3>
                        <p>
                            Avancer ensemble et privilégier
                            la réussite collective.
                        </p>
                    </article>

                    <article className={styles.carteValeur}>
                        <h3>RESPECT</h3>
                        <p>
                            Respecter nos coéquipiers, nos adversaires
                            et les officiels.
                        </p>
                    </article>

                    <article className={styles.carteValeur}>
                        <h3>DISCIPLINE</h3>
                        <p>
                            Faire preuve de sérieux, d'engagement
                            et de responsabilité.
                        </p>
                    </article>

                    <article className={styles.carteValeur}>
                        <h3>DIVERSITÉ</h3>
                        <p>
                            Rassembler différentes cultures autour
                            d'une passion commune.
                        </p>
                    </article>

                </div>

            </section>

            {/* DIRECTION DU CLUB */}

            <section className={styles.direction}>

                <h2>LA DIRECTION DU CLUB</h2>

                <div className={styles.separateur}></div>

                <article className={styles.carteDirection}>

                    <span className={styles.badge}>
                        FONDATEUR ET CAPITAINE
                    </span>

                    <h3>Jeremy-James Noivo</h3>

                    <p>Portugal 🇵🇹</p>

                    <p>
                        Responsable du développement du club,
                        de son organisation et de la représentation
                        de l'équipe sur le terrain.
                    </p>

                </article>

            </section>

            {/* COMPÉTITIONS */}

            <section className={styles.competitions}>

                <h2>NOS COMPÉTITIONS</h2>

                <div className={styles.separateur}></div>

                <div className={styles.grilleCompetitions}>

                    <article className={styles.carteCompetition}>

                        <h3>SAISON HIVERNALE 2027</h3>

                        <span className={styles.format}>7V7</span>

                        <p>Soccer à 7 joueurs</p>

                        <p>Ligue de soccer amateur du Québec</p>

                        <p>Centre multisports de Rosemère</p>

                        <p>Début : 5 janvier 2027</p>

                        <Link
                            to="/calendrier"
                            className={styles.bouton}
                        >
                            VOIR LE CALENDRIER
                        </Link>

                    </article>

                    <article className={styles.carteCompetition}>

                        <h3>SAISON ESTIVALE 2027</h3>

                        <span className={styles.format}>11V11</span>

                        <p>Soccer à 11 joueurs</p>

                        <p>Compétition estivale</p>

                        <p>
                            Informations et calendrier à venir.
                        </p>

                        <Link
                            to="/calendrier"
                            className={styles.bouton}
                        >
                            VOIR LE CALENDRIER
                        </Link>

                    </article>

                </div>

            </section>

            {/* LIGUE OFFICIELLE */}

            <section className={styles.ligue}>

                <h2>NOTRE LIGUE</h2>

                <div className={styles.separateur}></div>

                <h3>
                    LIGUE DE SOCCER AMATEUR DU QUÉBEC
                </h3>

                <span className={styles.sigle}>LSAQ</span>

                <p>
                    Retrouvez les calendriers officiels, les résultats,
                    les classements, les statistiques et les informations
                    concernant Montrealista FC directement sur le site
                    officiel de la ligue.
                </p>

                <div className={styles.boutons}>

                    <a
                        href="https://lsaquebec.ca/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.bouton}
                    >
                        SITE OFFICIEL DE LA LSAQ
                    </a>

                    <a
                        href="https://lsaquebec.ca/team/montrealista-fc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.boutonSecondaire}
                    >
                        MONTREALISTA FC SUR LA LSAQ
                    </a>

                </div>

            </section>

        </div>
    );
}

export default Club;