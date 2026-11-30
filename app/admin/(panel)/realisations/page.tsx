import Link from "next/link";
import { asc, desc } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requireUser } from "@/lib/admin/dal";
import { formatDate } from "@/lib/admin/util";
import { Empty, PageHead, StatusBadge } from "@/components/admin/ui";
import { Icons } from "@/components/admin/icons";
import ConfirmButton from "@/components/admin/ConfirmButton";
import { deleteCaseStudy } from "@/lib/admin/actions";

export const metadata = { title: "Réalisations" };

export default async function CasesPage() {
  await requireUser();
  const items = await db.select().from(schema.caseStudies).orderBy(asc(schema.caseStudies.sortOrder), desc(schema.caseStudies.updatedAt));
  return (
    <>
      <PageHead title="Réalisations" text="Les études de cas : chaque réalisation a sa page /realisations/adresse.">
        <Link href="/admin/realisations/nouvelle" className="adm-btn adm-btn--primary">
          {Icons.plus}
          Nouvelle réalisation
        </Link>
      </PageHead>
      <section className="adm-card">
        {items.length ? (
          <table className="adm-table">
            <thead>
              <tr>
                <th style={{ width: 70 }} />
                <th>Étude de cas</th>
                <th>Secteur</th>
                <th>Ordre</th>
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
                  <td><StatusBadge status={c.status} /></td>
                  <td>{formatDate(c.updatedAt)}</td>
                  <td>
                    <div className="adm-actions">
                      <a href={`/realisations/${c.slug}`} target="_blank" rel="noreferrer" className="adm-btn adm-btn--ghost adm-btn--sm">Voir</a>
                      <Link href={`/admin/realisations/${c.id}`} className="adm-btn adm-btn--sm">{Icons.edit}Modifier</Link>
                      {/* suppression possible seulement en brouillon */}
                      {c.status === "draft" ? (
                        <ConfirmButton action={deleteCaseStudy.bind(null, c.id)} confirm={`Supprimer définitivement « ${c.client || c.title} » ?`} label="Supprimer">
                          {Icons.trash}
                        </ConfirmButton>
                      ) : (
                        <button type="button" className="adm-btn adm-btn--danger adm-btn--sm" disabled aria-label="Supprimer : passez d'abord en brouillon" title="Passez d'abord en brouillon pour supprimer" data-tip="Passez d'abord en brouillon">
                          {Icons.trash}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <Empty title="Aucune réalisation pour l'instant" text="Ajoutez les études de cas qui apparaîtront sur la page Réalisations.">
            <Link href="/admin/realisations/nouvelle" className="adm-btn adm-btn--primary adm-btn--sm">Nouvelle réalisation</Link>
          </Empty>
        )}
      </section>
    </>
  );
}
