import EventsStage from "../sections/events/EventsStage.jsx";
import usePageMeta from "../lib/usePageMeta.js";

export default function EventsPage() {
  usePageMeta({
    title: "Kids Events & Storytime in Thoraipakkam, Chennai | The Reading Elf",
    description:
      "Storytelling, mystery nights and reading adventures for kids at The Reading Elf, Thoraipakkam, Chennai. See what's on this month.",
    path: "/events",
  });

  return (
    <main id="top" className="events-page">
      <EventsStage />
    </main>
  );
}
