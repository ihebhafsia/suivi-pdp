import { Button } from '@pdp/ui';
import {
  Bell,
  Building2,
  CalendarClock,
  ChevronDown,
  CircleDot,
  FileCheck2,
  Files,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldAlert,
  Users,
  Wrench,
} from 'lucide-react';

import { endDemoSession } from '../actions';

const navigation = [
  { label: 'Vue d’ensemble', icon: LayoutDashboard, active: true },
  { label: 'Entreprises', icon: Building2, active: false },
  { label: 'Plans de prévention', icon: Files, active: false },
  { label: 'Interventions', icon: Wrench, active: false },
  { label: 'Échéances', icon: CalendarClock, active: false },
];

const indicators = [
  { label: 'Entreprises actives', value: '—', caption: 'Disponible en Phase 3', icon: Building2 },
  { label: 'PDP actifs', value: '—', caption: 'Disponible en Phase 5', icon: FileCheck2 },
  {
    label: 'Échéances à 60 jours',
    value: '—',
    caption: 'Disponible en Phase 6',
    icon: CalendarClock,
  },
  { label: 'Dossiers bloqués', value: '—', caption: 'Disponible en Phase 8', icon: ShieldAlert },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-slate-200 bg-slate-950 text-white lg:flex lg:flex-col">
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="grid size-10 place-items-center rounded-xl bg-brand-600">
            <FileCheck2 aria-hidden="true" className="size-5" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">SAFT</p>
            <p className="font-semibold">Suivi PDP</p>
          </div>
        </div>

        <nav aria-label="Navigation principale" className="space-y-1 px-3 py-6">
          {navigation.map(({ label, icon: Icon, active }) => (
            <span
              aria-current={active ? 'page' : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                active ? 'bg-white/10 font-semibold text-white' : 'text-slate-400'
              }`}
              key={label}
            >
              <Icon aria-hidden="true" className="size-4.5" />
              {label}
            </span>
          ))}
        </nav>

        <div className="mt-auto border-t border-white/10 p-4">
          <div className="rounded-xl bg-white/[0.06] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
              <CircleDot aria-hidden="true" className="size-3 fill-current" />
              Environnement de démo
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-400">Socle technique Phase 1</p>
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              aria-label="Ouvrir le menu"
              className="grid size-10 place-items-center rounded-lg border border-slate-200 lg:hidden"
              type="button"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
            <div>
              <p className="text-xs font-medium text-slate-500">Espace de pilotage</p>
              <h1 className="font-semibold text-slate-950">Vue d’ensemble</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              aria-label="Notifications"
              className="relative grid size-10 place-items-center rounded-lg border border-slate-200 text-slate-600"
              type="button"
            >
              <Bell aria-hidden="true" className="size-5" />
            </button>
            <div className="hidden items-center gap-3 border-l border-slate-200 pl-4 sm:flex">
              <div className="grid size-9 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-800">
                DM
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold">Utilisateur démo</p>
                <p className="text-xs text-slate-500">Phase 1</p>
              </div>
              <ChevronDown aria-hidden="true" className="size-4 text-slate-400" />
            </div>
          </div>
        </header>

        <div className="p-5 sm:p-8">
          <section className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-brand-700">Vendredi 31 juillet 2026</p>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">
                Tableau de bord
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Le socle est opérationnel. Les indicateurs seront alimentés au fil des phases métier
                validées.
              </p>
            </div>
            <form action={endDemoSession}>
              <Button className="gap-2" type="submit" variant="secondary">
                <LogOut aria-hidden="true" className="size-4" />
                Fermer la session
              </Button>
            </form>
          </section>

          <section
            aria-label="Indicateurs principaux"
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
          >
            {indicators.map(({ label, value, caption, icon: Icon }) => (
              <article
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-card"
                key={label}
              >
                <div className="flex items-start justify-between">
                  <div className="grid size-10 place-items-center rounded-lg bg-slate-100 text-slate-600">
                    <Icon aria-hidden="true" className="size-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500">
                    À venir
                  </span>
                </div>
                <p className="mt-5 text-3xl font-semibold tracking-tight">{value}</p>
                <h3 className="mt-1 text-sm font-semibold">{label}</h3>
                <p className="mt-2 text-xs text-slate-500">{caption}</p>
              </article>
            ))}
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.5fr)]">
            <article className="rounded-xl border border-slate-200 bg-white shadow-card">
              <div className="border-b border-slate-200 px-6 py-5">
                <h3 className="font-semibold">Échéances à surveiller</h3>
                <p className="mt-1 text-sm text-slate-500">Aucune donnée métier pour le moment</p>
              </div>
              <div className="grid min-h-64 place-items-center p-8 text-center">
                <div>
                  <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-slate-100 text-slate-400">
                    <CalendarClock aria-hidden="true" className="size-7" />
                  </div>
                  <p className="mt-4 text-sm font-semibold text-slate-800">
                    Le tableau des échéances est prêt
                  </p>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    Les alertes J-60, J-30, J-14 et J-7 seront raccordées en Phase 6.
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-xl bg-brand-900 p-6 text-white shadow-card">
              <div className="grid size-11 place-items-center rounded-xl bg-white/10">
                <Users aria-hidden="true" className="size-5 text-sky-300" />
              </div>
              <h3 className="mt-6 text-lg font-semibold">Circuit de validation</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Les trois validations obligatoires resteront distinctes : chargé d’affaires,
                entreprise extérieure et HSE.
              </p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">
                  Règle structurante
                </p>
                <p className="mt-2 text-sm text-white">Aucune approbation automatique</p>
              </div>
            </article>
          </section>
        </div>
      </div>
    </main>
  );
}
