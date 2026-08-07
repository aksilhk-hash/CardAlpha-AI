import { AppShell } from "@/components/layout/AppShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

export default function Home() {
  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-8">
        <div>
          <Badge variant="intelligence">CardAlpha Intelligence</Badge>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Votre collection.
            <span className="alpha-gradient-text"> Sous contrôle.</span>
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base">
            Suivez vos cartes, analysez vos achats et identifiez les opportunités
            importantes depuis un seul espace.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card>
            <p className="text-sm text-zinc-500">Valeur totale</p>
            <p className="alpha-number mt-3 text-2xl font-semibold">0,00 €</p>
          </Card>

          <Card>
            <p className="text-sm text-zinc-500">Montant investi</p>
            <p className="alpha-number mt-3 text-2xl font-semibold">0,00 €</p>
          </Card>

          <Card>
            <p className="text-sm text-zinc-500">Plus-value</p>
            <p className="alpha-number mt-3 text-2xl font-semibold text-emerald-300">
              0,00 €
            </p>
          </Card>

          <Card>
            <p className="text-sm text-zinc-500">Cartes</p>
            <p className="alpha-number mt-3 text-2xl font-semibold">0</p>
          </Card>
        </div>

        <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
          <Card className="min-h-72">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Performance du portefeuille</p>
                <p className="mt-1 text-sm text-zinc-500">
                  L’historique apparaîtra après vos premiers ajouts.
                </p>
              </div>

              <Badge>30 jours</Badge>
            </div>

            <div className="flex min-h-48 items-center justify-center text-sm text-zinc-600">
              Aucune donnée pour le moment
            </div>
          </Card>

          <Card className="min-h-72 alpha-gradient-border">
            <Badge variant="intelligence">Intelligence</Badge>

            <h2 className="mt-4 text-lg font-semibold">
              Commencez par votre première carte
            </h2>

            <p className="mt-2 text-sm leading-6 text-zinc-400">
              CardAlpha pourra ensuite analyser votre prix d’achat, votre exposition
              et les futures opportunités.
            </p>

            <Button className="mt-6">
              Ajouter une carte
            </Button>
          </Card>
        </div>

        <Card>
          <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <Input
              label="Recherche rapide"
              placeholder="Pikachu, Luffy, Blue-Eyes..."
            />

            <Button variant="secondary">
              Analyser
            </Button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}