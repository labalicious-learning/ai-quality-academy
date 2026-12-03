// © 2026 Jared Cluff. One deck source, two editions.
// decks/NN-*.md is the single source. Two markers control the split:
//   <!-- _class: instructor -->   the whole slide is instructor-only
//   any other HTML comment        a presenter note (instructor edition only)
// Marp directive comments (_class, _paginate, ...) are kept in both editions.

const DIRECTIVE = /^<!--\s*_?(class|paginate|header|footer|backgroundColor|backgroundImage|color|theme|style)\s*:[^\n]*-->$/;

function parts(raw) {
  const source = raw.replace(/\r\n/g, '\n');
  const m = source.match(/^---\n[\s\S]*?\n---\n/);
  if (!m) throw new Error('deck has no front matter');
  return { front: m[0], slides: source.slice(m[0].length).split(/\n---\n/) };
}
const isInstructorSlide = slide => /<!--\s*_class:\s*[^>]*\binstructor\b[^>]*-->/.test(slide);
const stripNotes = slide => slide.replace(/<!--[\s\S]*?-->/g, c => (DIRECTIVE.test(c.trim()) ? c : '')).replace(/\n{3,}/g, '\n\n');

export function studentEdition(source) {
  const { front, slides } = parts(source);
  return front + slides.filter(s => !isInstructorSlide(s)).map(stripNotes).join('\n---\n');
}

const HOW_TO = `
<!-- _class: instructor -->

# Instructor edition: how to present

- Press **P** to open presenter view: your notes, the next slide and a timer in a second window.
- On Zoom, share **only the slide window**, never the presenter window.
- Amber slides like this one are for you. Students never see them.
- The student edition is the same deck without the amber slides or notes.
`;

export function instructorEdition(source) {
  const { front, slides } = parts(source);
  const footer = front.replace(/^footer:\s*"(.*)"$/m, (_, f) => `footer: "Instructor edition · ${f}"`);
  return footer + [slides[0], HOW_TO, ...slides.slice(1)].join('\n---\n');
}
