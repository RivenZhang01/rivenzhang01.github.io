import {
  entriesFor,
  entrySummary,
  sections,
  type Section,
} from '@/lib/content';
import { EntryBrowser } from './entry-browser';

export function SectionIndex({ section }: { section: Section }) {
  const entries = entriesFor(section).map(entrySummary);
  const labels = {
    notes: 'Learning notes',
    blog: 'Thoughts & practice',
    papers: 'Reading notes',
  };
  return (
    <main id="main" tabIndex={-1} className="index-layout">
      <aside className="index-intro">
        <p className="eyebrow">{labels[section]}</p>
        <h1>{sections[section].title}</h1>
        <p>{sections[section].description}</p>
        <span className="topic-label">Multimodal Agent</span>
      </aside>
      <div className="index-main">
        <EntryBrowser entries={entries} section={section} />
      </div>
    </main>
  );
}
