import { Link } from "react-router-dom";
import Carte from "../components/Carte";
import styles from "./Accueil.module.css";

const images = `${import.meta.env.BASE_URL}images/`;

function Accueil() {
    return (
        <>
            {/* SECTION PRINCIPALE */}

            <section className={styles.hero}>
                <div className={styles.heroContent}>

                    <p className={styles.localisation}>
                        MONTRÉAL • QUÉBEC • CANADA
                    </p>

                    <h1>MONTREALISTA FC</h1>

                    <h2>PASSION. AMBITION. UNITÉ.</h2>

                    <p className={styles.description}>
                        Bienvenue sur le site officiel de Montrealista FC,
                        un club de soccer amateur montréalais fondé en 2026.
                        Une équipe unie par la passion du football,
                        l'ambition et l'esprit de compétition.
                    </p>

                    <div className={styles.boutons}>
                        <Link
                            to="/effectif"
                            className={styles.boutonPrincipal}
                        >
                            DÉCOUVRIR L'EFFECTIF
                        </Link>

                        <Link
                            to="/calendrier"
                            className={styles.boutonSecondaire}
                        >
                            CALENDRIER DES MATCHS
                        </Link>
                    </div>

                </div>
            </section>

            {/* PRÉSENTATION DU CLUB */}

            <section className={styles.presentation}>

                <h2>BIENVENUE CHEZ MONTREALISTA FC</h2>

                <p>
                    Fondé en 2026 à Montréal, Montrealista FC est un club
                    de soccer amateur qui rassemble des joueurs passionnés
                    provenant de différentes cultures et nationalités.
                </p>

                <p>
                    Notre ambition est de bâtir une équipe compétitive,
                    disciplinée et unie, tout en représentant fièrement
                    les couleurs de notre club.
                </p>

                <Link
                    to="/club"
                    className={styles.boutonPrincipal}
                >
                    EN SAVOIR PLUS SUR LE CLUB
                </Link>

            </section>

            {/* CARTES RÉUTILISABLES */}

            <section className={styles.decouverte}>

                <h2>DÉCOUVRIR MONTREALISTA FC</h2>

                <p className={styles.introduction}>
                    Explorez notre univers et découvrez toutes
                    les informations concernant notre club.
                </p>

                <div className={styles.grilleDecouverte}>

                    <Carte
                        image={`${images}club.png`}
                        titre="NOTRE CLUB"
                        description="Découvrez notre histoire, notre identité, nos valeurs et nos ambitions."
                        alt="Illustration de l'emblème de Montrealista FC"
                        lien="/club"
                    />

                    <Carte
                        image={`${images}effectif.png`}
                        titre="NOTRE EFFECTIF"
                        description="Découvrez les joueurs qui représentent Montrealista FC pour la saison 2027."
                        alt="Uniforme blanc et vert de Montrealista FC"
                        lien="/effectif"
                    />

                    <Carte
                        image={`${images}competitions.png`}
                        titre="NOS COMPÉTITIONS"
                        description="Consultez le calendrier de nos rencontres hivernales et estivales."
                        alt="Terrain de soccer éclairé"
                        lien="/calendrier"
                    />

                    <Carte
                        image={`${images}statistiques.png`}
                        titre="NOS STATISTIQUES"
                        description="Suivez les performances, les résultats et les statistiques de notre équipe."
                        alt="Illustration d'un tableau de statistiques sportives"
                        lien="/statistiques"
                    />

                    <Carte
                        image={`${images}galerie.png`}
                        titre="NOTRE GALERIE"
                        description="Retrouvez prochainement les meilleurs moments de notre aventure sportive."
                        alt="Ballon et crampons sur un terrain de soccer"
                        lien="/galerie"
                    />

                    <Carte
                        image={`${images}MontrealistaFC.png`}
                        titre="NOS PARTENAIRES"
                        description="Découvrez les entreprises qui soutiennent notre club et son développement."
                        alt="Logo officiel de Montrealista FC"
                        lien="/partenaires"
                    />

                </div>

            </section>

            {/* SAISON 2027 */}

            <section className={styles.competitions}>

                <h2>SAISON 2027</h2>

                <div className={styles.grille}>

                    <article className={styles.carte}>
                        <h3>SAISON HIVERNALE</h3>

                        <h2>7V7</h2>

                        <p>
                            Ligue de soccer amateur du Québec (LSAQ)
                        </p>

                        <p>
                            Centre multisports de Rosemère
                        </p>

                        <p>
                            Premier match : 6 janvier 2027
                        </p>

                        <Link to="/calendrier">
                            Voir le calendrier
                        </Link>
                    </article>

                    <article className={styles.carte}>
                        <h3>SAISON ESTIVALE</h3>

                        <h2>11V11</h2>

                        <p>Saison estivale 2027</p>

                        <p>
                            Informations et calendrier à venir.
                        </p>

                        <Link to="/calendrier">
                            Voir le calendrier
                        </Link>
                    </article>

                </div>

            </section>

            {/* INFORMATIONS DU CLUB */}

            <section className={styles.informations}>

                <h2>MONTREALISTA FC EN CHIFFRES</h2>

                <div className={styles.grille}>

                    <article className={styles.carte}>
                        <h2>2026</h2>
                        <p>Année de fondation</p>
                    </article>

                    <article className={styles.carte}>
                        <h2>25</h2>
                        <p>Joueurs dans l'effectif</p>
                    </article>

                    <article className={styles.carte}>
                        <h2>2</h2>
                        <p>Formats de compétition</p>
                    </article>

                    <article className={styles.carte}>
                        <h2>3</h2>
                        <p>Partenaires officiels</p>
                    </article>

                </div>

            </section>

            {/* LIGUE OFFICIELLE */}

            <section className={styles.ligue}>

                <h2>NOTRE LIGUE</h2>

                <h3>
                    Ligue de soccer amateur du Québec — LSAQ
                </h3>

                <p>
                    Retrouvez les informations officielles, les calendriers,
                    les résultats, les classements et les statistiques
                    de Montrealista FC sur le site de la ligue.
                </p>

                <div className={styles.boutons}>

                    <a
                        href="https://lsaquebec.ca/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.boutonPrincipal}
                    >
                        SITE OFFICIEL DE LA LSAQ
                    </a>

                    <a
                        href="https://lsaquebec.ca/team/montrealista-fc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.boutonSecondaire}
                    >
                        NOTRE PAGE SUR LA LSAQ
                    </a>

                </div>

            </section>

            {/* PARTENAIRES OFFICIELS */}

            <section className={styles.partenaires}>

                <h2>NOS PARTENAIRES OFFICIELS</h2>

                <p>
                    Montrealista FC remercie ses partenaires
                    pour leur confiance et leur soutien.
                </p>

                <div className={styles.grille}>

                    <article className={styles.carte}>
                        <h3>JAPON ROLLS</h3>
                        <p>Restaurant de sushis</p>
                    </article>

                    <article className={styles.carte}>
                        <h3>514 AUTO LAB</h3>
                        <p>Esthétique et protection automobile</p>
                    </article>

                    <article className={styles.carte}>
                        <h3>CAZEAUCÉRAMIK</h3>
                        <p>Pose de carrelage</p>
                    </article>

                </div>

                <Link
                    to="/partenaires"
                    className={styles.boutonPrincipal}
                >
                    DÉCOUVRIR NOS PARTENAIRES
                </Link>

            </section>
        </>
    );
}

export default Accueil;