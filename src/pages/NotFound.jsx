import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container center">
        <p className="script">oops, this table is empty</p>
        <h1 className="display huge">404</h1>
        <Link className="btn" to="/">Back to home</Link>
      </div>
    </section>
  );
}
