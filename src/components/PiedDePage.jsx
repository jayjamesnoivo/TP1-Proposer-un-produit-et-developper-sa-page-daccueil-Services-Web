function PiedDePage() {
  const annee = new Date().getFullYear();

  return (
    <footer className="pied-de-page">
      <h3>MONTREALISTA FC</h3>
      <p>Montréal, Québec, Canada</p>
      <p>Fondé en 2026</p>
      <p>Site Web développé par Jeremy-James Noivo</p>
      <p>© {annee} Montrealista FC. Tous droits réservés.</p>
    </footer>
  );
}

export default PiedDePage;