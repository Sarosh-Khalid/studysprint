import { Suspense } from "react";
import { StudyLoader } from "./study-loader";

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 p-8">
      <Suspense fallback={<p className="text-gray-500">Loading cards…</p>}>
        <StudyLoader params={params} />
      </Suspense>
    </main>
  );
}
