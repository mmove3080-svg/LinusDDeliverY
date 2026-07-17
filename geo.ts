import { SECTION_IDS } from "@/lib/constants";

/**
 * Application shell.
 * Section components land in Stage 2 (homepage) and Stage 3 (tracking).
 * Placeholders below keep the anchors, scroll offsets, and layout contract
 * stable while sections are built out.
 */
export default function App() {
  return (
    <div className="min-h-screen">
      {/* Stage 2: <Navbar /> */}
      <main>
        <section id={SECTION_IDS.home} aria-label="Home" />
        <section id={SECTION_IDS.track} aria-label="Track your package" />
        <section id={SECTION_IDS.whatWeDo} aria-label="What we do" />
        <section id={SECTION_IDS.whyChooseUs} aria-label="Why choose us" />
        <section id={SECTION_IDS.reviews} aria-label="Customer reviews" />
      </main>
      {/* Stage 2: <Footer /> */}
    </div>
  );
}
