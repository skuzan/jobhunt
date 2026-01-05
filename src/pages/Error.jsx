import { Link } from 'react-router-dom';

const Error = () => {
  return (
    <section className="error-page">
      <h1>404</h1>
      <p>Aradığınız sayfayı bulamadık.</p>
      <Link className="btn btn--primary" to="/">
        Ana Sayfaya Dön
      </Link>
    </section>
  );
};

export default Error;
