import { redirect } from "next/navigation";
import { oracleCatalogHref } from "@/lib/catalog-url";

export default function CatalogPage() {
  redirect(oracleCatalogHref);
}