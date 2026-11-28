import { HashRouter, Routes, Route } from "react-router-dom";

import Entete from "./components/Entete";
import Contenu from "./components/Contenu";
import PiedDePage from "./components/PiedDePage";
import ScrollToTop from "./components/ScrollToTop";

import Accueil from "./pages/Accueil";
import Club from "./pages/Club";
import Effectif from "./pages/Effectif";
import Calendrier from "./pages/Calendrier";
import Statistiques from "./pages/Statistiques";
import Galerie from "./pages/Galerie";
import Partenaires from "./pages/Partenaires";

import "./App.css";

function App() {
    return (
        <HashRouter>

            <ScrollToTop />

            <Entete />

            <Contenu>

                <Routes>
                    <Route path="/" element={<Accueil />} />
                    <Route path="/club" element={<Club />} />
                    <Route path="/effectif" element={<Effectif />} />
                    <Route path="/calendrier" element={<Calendrier />} />
                    <Route path="/statistiques" element={<Statistiques />} />
                    <Route path="/galerie" element={<Galerie />} />
                    <Route path="/partenaires" element={<Partenaires />} />
                    <Route path="*" element={<Accueil />} />
                </Routes>

            </Contenu>

            <PiedDePage />

        </HashRouter>
    );
}

export default App;