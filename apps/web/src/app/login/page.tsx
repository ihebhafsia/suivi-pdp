import { Button } from '@pdp/ui';
import { ArrowRight, CheckCircle2, FileCheck2, LockKeyhole, ShieldCheck } from 'lucide-react';

import { startDemoSession } from '../actions';

const safeguards = [
  'Validation humaine obligatoire',
  'Versions et décisions traçables',
  'Documents conservés en espace privé',
];

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-100 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(480px,0.95fr)]">
      <section className="relative hidden overflow-hidden bg-brand-900 px-12 py-12 text-white lg:flex lg:flex-col">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(56,189,248,0.18),transparent_36%),linear-gradient(145deg,transparent_35%,rgba(15,23,42,0.35))]" />
        <div className="relative z-10 flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-xl border border-white/20 bg-white/10">
            <FileCheck2 aria-hidden="true" className="size-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-200">
              SAFT Bordeaux
            </p>
            <p className="text-lg font-semibold">Prévention &amp; conformité</p>
          </div>
        </div>

        <div className="relative z-10 my-auto max-w-xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
            Plans de prévention
          </p>
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight">
            Une vision claire des interventions extérieures.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
            Centralisez les dossiers, anticipez les échéances et préparez chaque décision HSE avec
            une traçabilité complète.
          </p>

          <ul className="mt-10 space-y-4">
            {safeguards.map((safeguard) => (
              <li className="flex items-center gap-3 text-sm text-slate-200" key={safeguard}>
                <CheckCircle2 aria-hidden="true" className="size-5 text-sky-300" />
                {safeguard}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-slate-400">
          Application interne — accès réservé aux personnes autorisées
        </p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <div className="grid size-10 place-items-center rounded-xl bg-brand-800 text-white">
              <FileCheck2 aria-hidden="true" className="size-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
                SAFT Bordeaux
              </p>
              <p className="font-semibold text-slate-900">Suivi PDP</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-card sm:p-9">
            <div className="mb-8">
              <div className="mb-5 grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-800">
                <LockKeyhole aria-hidden="true" className="size-6" />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                Accès de démonstration
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Phase 1 — utilisez la session temporaire pour vérifier le tableau de bord protégé.
              </p>
            </div>

            <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
              <div className="flex gap-3">
                <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-amber-700" />
                <p className="text-sm leading-6 text-amber-950">
                  Cette session ne remplace pas l’authentification sécurisée et le RBAC prévus en
                  Phase 2.
                </p>
              </div>
            </div>

            <form action={startDemoSession}>
              <Button className="w-full gap-2" type="submit">
                Ouvrir l’espace de démonstration
                <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
            </form>
          </div>

          <p className="mt-6 text-center text-xs leading-5 text-slate-500">
            Aucune donnée métier réelle n’est chargée dans cet environnement.
          </p>
        </div>
      </section>
    </main>
  );
}
