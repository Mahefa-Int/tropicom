import { redirect } from "next/navigation";

// « L'Agence » est un menu parent sans contenu propre : on ouvre le récit de l'agence (Notre histoire).
export default function AgencePage() {
  redirect("/agence/notre-histoire");
}
