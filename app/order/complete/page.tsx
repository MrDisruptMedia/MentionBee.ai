import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Report einrichten | MentionBee",
  description: "Der bisherige Nachkaufweg legt keinen weiteren Report an.",
  robots: { index: false, follow: false },
  alternates: { canonical: canonicalUrl("/order/complete") },
};

export default async function OrderCompletePage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const params = await searchParams;
  const sessionId = params.session_id?.trim() ?? "";
  if (sessionId) {
    redirect(`https://app.mentionbee.ai/audit?session_id=${encodeURIComponent(sessionId)}`);
  }

  return (
    <div className="mx-auto max-w-lg px-4 pt-24 pb-16 text-center">
      <h1 className="font-heading text-3xl font-bold tracking-tight text-mention-dark">
        Bestellung auf der Report-Seite
      </h1>
      <p className="mt-4 text-base leading-relaxed text-mention-gray">
        Diese Adresse legt keinen Report mehr an. Eine bezahlte Session öffnest du über den Link in
        deiner E-Mail oder unter dem Audit.
      </p>
      <Link
        href="/report"
        className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-mention-dark"
      >
        Zur Bestellseite
      </Link>
    </div>
  );
}
