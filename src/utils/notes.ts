import { getCollection, type CollectionEntry } from "astro:content";

export type NoteEntry = CollectionEntry<"notes">;

export async function getVisibleNotes(): Promise<NoteEntry[]> {
  const entries = await getCollection("notes", ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });

  return entries.sort((a, b) => {
    const timeA = a.data.date ? a.data.date.getTime() : 0;
    const timeB = b.data.date ? b.data.date.getTime() : 0;
    return timeB - timeA || a.id.localeCompare(b.id);
  });
}

export function formatNoteDate(date?: Date): string {
  if (!date) return "";
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}.${m}.${d}`;
}
