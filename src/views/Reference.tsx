import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileQuestion,
  Lightbulb,
  MessageSquare,
  Search,
  Users,
} from 'lucide-react'
import { discussion, repo, getLesson } from '../content/index.ts'
import { normalise } from '../content/references.ts'
import { terms } from '../content/glossary.ts'
import { Heading, Outside } from '../common.tsx'
export function Glossary() {
  const [q, query] = useState('')
  const words = normalise(q).split(/\s+/)
  const rows = terms.filter(([term, description, id]) => {
    const context = normalise([term, description, getLesson(id)?.title].join(' '))
    return words.every((w) => context.includes(w))
  })
  return (
    <div className="shell narrow">
      <Heading title="Glossary" eyebrow="Reference">
        Historical methods and technical ideas, each linked to an example.
      </Heading>
      <label className="find">
        <Search />
        <input
          aria-label="Find a term"
          type="search"
          value={q}
          onChange={(e) => query(e.target.value)}
          placeholder="Find a term"
        />
      </label>
      <dl className="terms">
        {rows.map(([term, text, id]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>
              {text}
              <a className="link" href={'#/lesson/' + id}>
                {getLesson(id)?.title}
                <ArrowRight size={15} />
              </a>
            </dd>
          </div>
        ))}
      </dl>
      {!rows.length && <p>No matching term. Try a shorter phrase.</p>}
    </div>
  )
}
export function Community() {
  const rooms = [
    {
      icon: FileQuestion,
      name: 'Ask a question',
      link: 'q-a',
      detail: 'Post a puzzle from a lesson, explain your reasoning and tell others where you got stuck.',
    },
    {
      icon: BookOpen,
      name: 'Show your work',
      link: 'show-and-tell',
      detail:
        'Share a reconstruction, a visualisation or a capstone. Identify one decision you want feedback on.',
    },
    {
      icon: Lightbulb,
      name: 'Suggest an idea',
      link: 'ideas',
      detail:
        'Recommend a missing perspective, a reading or a new experiment. Include a source when possible.',
    },
    {
      icon: MessageSquare,
      name: 'Study together',
      link: 'general',
      detail:
        'Compare interpretations and trade reading notes. Say which lesson your question comes from.',
    },
  ]
  return (
    <div className="shell">
      <Heading eyebrow="Community" title="Learn with others">
        Bring a source, a question or a first draft. Public conversations take place on GitHub
        Discussions. Anyone can read them. Posting requires a GitHub account.
      </Heading>
      <div className="actions">
        <Outside className="btn primary" href={discussion}>
          <Users size={18} />
          Open discussions
        </Outside>
        <Outside className="link" href={repo + '/issues/new/choose'}>
          Report a correction
        </Outside>
      </div>
      <div className="rooms">
        {rooms.map((r) => (
          <a
            key={r.link}
            className="feature"
            href={discussion + '/categories/' + r.link}
            target="_blank"
            rel="noreferrer"
          >
            <r.icon />
            <h2>
              {r.name}
              <ArrowUpRight />
            </h2>
            <p>{r.detail}</p>
          </a>
        ))}
      </div>
      <section className="route">
        <h2>A 30-minute reading group</h2>
        <ol>
          <li>
            <strong>5 minutes.</strong> Choose one object or passage from a lesson. Each reader writes
            one observation without interpreting it.
          </li>
          <li>
            <strong>10 minutes.</strong> Compare two explanations. Identify a source that might help
            distinguish them.
          </li>
          <li>
            <strong>10 minutes.</strong> Ask whose experience is missing and which modern analogy might
            mislead you.
          </li>
          <li>
            <strong>5 minutes.</strong> Write one revised claim. Share only what the group agrees to make
            public.
          </li>
        </ol>
        <p>
          Discuss claims respectfully. Credit authors and avoid posting private notes or personal
          details. Epoch never posts on your behalf.
        </p>
        <div className="actions">
          <Outside className="link" href={repo + '/blob/main/docs/teaching.md'}>
            Teaching guide and rubric
          </Outside>
          <Outside className="link" href={repo + '/blob/main/CONTRIBUTING.md'}>
            Contribute material
          </Outside>
          <Outside className="link" href={repo + '/blob/main/CODE_OF_CONDUCT.md'}>
            Community standards
          </Outside>
        </div>
      </section>
    </div>
  )
}
