import Link from "next/link";
import { asc, desc, eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requireUser } from "@/lib/admin/dal";
import { formatDate } from "@/lib/admin/util";
import { Empty, PageHead, StatusBadge } from "@/components/admin/ui";
import { Icons } from "@/components/admin/icons";
import ConfirmButton from "@/components/admin/ConfirmButton";
import HomeToggle from "@/components/admin/HomeToggle";
import { deleteCaseStudy, unpublishCaseStudy } from "@/lib/admin/actions";
import { HOME_MAX, parseDetails } from "@/lib/cases";

export const metadata = { title: "Réalisations" };

const FILTERS = [
  { key: undefined, label: "Toutes" },
  { key: "publiees", label: "Publiées" },
  { key: "brouillons", label: "Brouillons" },
] as const;

export default async function CasesPage({ searchParams }: { searchParams: Promise<{ filtre?: string }> }) {
  await requireUser();
  const { filtre } = await searchParams;
  const status = filtre === "brouillons" ? "draft" : filtre === "publiees" ? "published" : undefined;
  const all = await db
    .select({ status: schema.caseStudies.status, details: schema.caseStudies.details })
    .from(schema.caseStudies);
  const onHome = all.filter((c) => c.status === "published" && parseDetails(c.details).home).length;
  const count = { undefined: all.length, publiees: all.filter((c) => c.status === "published").length, brouillons: all.filter((c) => c.status === "draft").length };
  const items = await db
    .select()
    .from(schema.caseStudies)
    .where(status ? eq(schema.caseStudies.status, status) : undefined)
    .orderBy(asc(schema.caseStudies.sortOrder), desc(schema.caseStudies.updatedAt));
  const here = "/admin/realisations" + (status ? `?filtre=${filtre}` : "");
  return (
    <>
      <PageHead title="Réalisations" text="Les études de cas : chaque réalisation a sa page /realisations/adresse.">
        <Link href="/admin/realisations/nouvelle" className="adm-btn adm-btn--primary">
          {Icons.plus}
          Nouvelle réalisation
        </Link>
      </PageHead>
      <section className="adm-card">
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          {FILTERS.map((f) => (
            <Link
              key={f.label}
              href={f.key ? `/admin/realisations?filtre=${f.key}` : "/admin/realisations"}
              className={"adm-btn adm-btn--sm" + ((status ? filtre : undefined) === f.key ? "" : " adm-btn--ghost")}
            >
              {f.label} ({count[String(f.key) as keyof typeof count]})
            </Link>
          ))}
        </div>
        {onHome > HOME_MAX && (
          <p className="adm-alert adm-alert--error">
            {onHome} réalisations publiées sont cochées « Afficher sur l&apos;accueil » : seules les {HOME_MAX} premières (ordre d&apos;affichage) y apparaissent. Décochez-en {onHome - HOME_MAX} dans la colonne « Accueil ».
          </p>
        )}
        {items.length ? (
          <table className="adm-table">
            <thead>
              <tr>
                <th style={{ width: 70 }} />
                <th>Étude de cas</th>
                <th>Secteur</th>
                <th>Ordre</th>
                <th>Accueil</th>
                <th>Statut</th>
                <th>Modifiée</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map((c) => (
                <tr key={c.id}>
                  <td>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {c.coverUrl ? <img className="adm-thumb" src={c.coverUrl} alt="" /> : <span className="adm-thumb" style={{ display: "block" }} />}
                  </td>
                  <td>
                    <Link href={`/admin/realisations/${c.id}`} className="adm-strong">{c.client || c.title}</Link>
                    <span className="adm-sub">{c.title}</span>
                  </td>
                  <td>{c.sector ?? "—"}</td>
                  <td>{c.sortOrder}</td>
                  <td>
                    <HomeToggle id={c.id} on={parseDetails(c.details).home} name={c.client || c.title} />
                  </td>
                  <td><StatusBadge status={c.status} /></td>
                  <td>{formatDate(c.updatedAt)}</td>
                  <td>
                    <div className="adm-actions">
                      <a href={`/realisations/${c.slug}`} target="_blank" rel="noreferrer" className="adm-btn adm-btn--ghost adm-btn--sm">Voir</a>
                      <Link href={`/admin/realisations/${c.id}`} className="adm-btn adm-btn--sm">{Icons.edit}Modifier</Link>
                      {/* suppression possible seulement en brouillon */}
                      {c.status === "draft" ? (
                        <ConfirmButton action={deleteCaseStudy.bind(null, c.id, here)} confirm={`Supprimer définitivement « ${c.client || c.title} » ?`} label="Supprimer">
                          {Icons.trash}
                        </ConfirmButton>
                      ) : (
                        <ConfirmButton
                          action={unpublishCaseStudy.bind(null, c.id)}
                          confirm={`« ${c.client || c.title} » est publiée : la passer en brouillon (elle sera retirée du site) ?

Vous pourrez ensuite la supprimer.`}
                          label="Passer en brouillon pour supprimer"
                        >
                          {Icons.trash}
                        </ConfirmButton>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          status ? (
            <Empty title={status === "draft" ? "Aucune réalisation en brouillon" : "Aucune réalisation publiée"} text="Les autres réalisations sont dans l'onglet « Toutes »." />
          ) : (
          <Empty title="Aucune réalisation pour l'instant" text="Ajoutez les études de cas qui apparaîtront sur la page Réalisations.">
            <Link href="/admin/realisations/nouvelle" className="adm-btn adm-btn--primary adm-btn--sm">Nouvelle réalisation</Link>
          </Empty>
          )
        )}
      </section>
    </>
  );
}
