export default function PiedDePage() {
  return (
    <footer className="site py-5 mt-4">
      <div className="container">
        <div className="row gy-3 align-items-center">
          <div className="col-md-8">
            <div className="brand-footer mb-1">Fleurs de saison</div>
            <p className="mb-0 small">Vos bouquets composés à la main, livrés avec soin à la bonne adresse.</p>
          </div>
          <div className="col-md-4 text-md-end small">
            &copy; {new Date().getFullYear()} Fleurs de saison
          </div>
        </div>
      </div>
    </footer>
  );
}
