import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-2xl surface rounded-3xl p-10 text-center">
        <p className="text-sm font-semibold text-muted">404</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          Page introuvable
        </h1>
        <p className="mt-3 text-muted">
          Le lien est peut-être incorrect, ou la page a été déplacée.
        </p>
        <div className="mt-6 flex justify-center">
          <Button href="/">Retour à l’accueil</Button>
        </div>
      </div>
    </div>
  );
}

