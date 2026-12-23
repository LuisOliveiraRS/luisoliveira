import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <Helmet>
        <title>Página não encontrada | Luis Oliveira</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-lg text-center">
        <div className="mb-4 font-display text-7xl font-bold text-primary">404</div>
        <h1 className="mb-4 font-display text-3xl font-bold">Página não encontrada</h1>
        <p className="mb-8 text-lg text-muted-foreground">
          O endereço que você acessou não existe ou foi movido.
        </p>
        <Button variant="hero" size="lg" asChild>
          <Link to="/">Voltar para a página inicial</Link>
        </Button>
      </div>
    </main>
  );
};

export default NotFound;
