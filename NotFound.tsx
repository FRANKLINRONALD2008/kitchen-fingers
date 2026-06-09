import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="bg-dark min-h-screen pt-20 flex items-center justify-center">
      <div className="text-center px-4">
        <div className="font-heading text-9xl font-bold text-amber/20 mb-4">404</div>
        <h1 className="font-heading text-4xl font-bold text-cream mb-4">Page Not Found</h1>
        <p className="font-body text-white/50 mb-8 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist. Maybe the dish you're craving is on our menu?
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/"
            className="bg-amber hover:bg-amber-light text-dark px-8 py-3 rounded-full font-semibold transition-all"
          >
            <i className="fa-solid fa-home mr-2" />
            Go Home
          </Link>
          <Link
            to="/menu"
            className="border border-white/20 hover:border-amber text-white hover:text-amber px-8 py-3 rounded-full font-semibold transition-all"
          >
            <i className="fa-solid fa-utensils mr-2" />
            View Menu
          </Link>
        </div>
      </div>
    </div>
  );
}
