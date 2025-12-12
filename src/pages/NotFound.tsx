import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center px-6">
          <p className="text-gold text-9xl font-serif mb-4">404</p>
          <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            Strona nie została znaleziona
          </h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Przepraszamy, ale strona której szukasz nie istnieje lub została przeniesiona.
          </p>
          <Link
            to="/"
            className="premium-button inline-flex items-center gap-2 px-8 py-4 text-accent-foreground font-medium tracking-wide"
          >
            <Home className="w-4 h-4" />
            Wróć na stronę główną
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
