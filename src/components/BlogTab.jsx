import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Clock, Tag } from 'lucide-react';
import portfolio from '../data/portfolio.json';

export default function BlogTab() {
  const [selectedSlug, setSelectedSlug] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('All');

  const activePost = portfolio.blogPosts.find((p) => p.slug === selectedSlug);
  const categories = ['All', 'Hackathon', 'Project Deep Dive', 'Competitive Programming'];

  const filteredPosts = portfolio.blogPosts.filter(
    (p) => categoryFilter === 'All' || p.category === categoryFilter
  );

  if (activePost) {
    return (
      <article className="space-y-5">
        <button
          type="button"
          onClick={() => setSelectedSlug(null)}
          className="nb-shadow-sm inline-flex items-center gap-2 border-2 border-line bg-elevated px-3 py-1.5 font-mono text-xs font-bold text-ink hover:border-[var(--tn-blue)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to all posts</span>
        </button>

        <div className="nb-card-sm p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span
              className="nb-tag px-2 py-0.5"
              style={{ borderColor: 'var(--tn-purple)', color: 'var(--tn-purple)' }}
            >
              {activePost.category}
            </span>
            <span className="text-subtle">·</span>
            <span className="text-muted">{activePost.date}</span>
            <span className="text-subtle">·</span>
            <span className="inline-flex items-center gap-1 text-muted">
              <Clock className="h-3 w-3" />
              <span>{activePost.readTime}</span>
            </span>
          </div>

          <h2 className="mt-3 font-heading text-xl font-bold text-ink sm:text-2xl">
            {activePost.title}
          </h2>
          <p className="mt-2 border-l-2 border-[var(--tn-blue)] pl-3 text-sm italic text-muted">
            {activePost.summary}
          </p>

          <div className="mt-6 space-y-5 border-t-2 border-line pt-5">
            {activePost.sections.map((sec) => (
              <section key={sec.heading} className="space-y-1.5">
                <h3
                  className="font-heading text-base font-bold"
                  style={{ color: 'var(--tn-blue)' }}
                >
                  {sec.heading}
                </h3>
                <p className="text-sm leading-relaxed text-ink">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5 border-t-2 border-line pt-4">
            {activePost.tags.map((t) => (
              <span
                key={t}
                className="nb-tag inline-flex items-center gap-1 bg-elevated px-2 py-0.5 font-mono text-muted"
              >
                <Tag className="h-2.5 w-2.5 opacity-70" />
                <span>{t}</span>
              </span>
            ))}
          </div>
        </div>
      </article>
    );
  }

  return (
    <section id="blog" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="nb-section-label">blog.md · Engineering Notes &amp; Hackathons</span>
          <h2 className="mt-1 font-heading text-xl font-bold text-ink">
            Project writeups &amp; hackathon experiences
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className="nb-shadow-sm cursor-pointer border-2 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider transition"
                style={{
                  borderColor: active ? 'var(--tn-purple)' : 'var(--border-subtle)',
                  color: active ? '#000' : 'var(--text-secondary)',
                  backgroundColor: active ? 'var(--tn-purple)' : 'var(--bg-surface)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {filteredPosts.map((post) => (
          <article key={post.slug} className="nb-card-sm nb-card-hover p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="nb-tag px-2 py-0.5 font-mono"
                style={{ borderColor: 'var(--tn-purple)', color: 'var(--tn-purple)' }}
              >
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
                <Clock className="h-3 w-3" />
                <span>{post.readTime}</span>
              </span>
            </div>

            <h3 className="mt-3 font-heading text-lg font-bold text-ink">{post.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">{post.summary}</p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((t) => (
                  <span
                    key={t}
                    className="nb-tag inline-flex items-center gap-1 bg-elevated px-2 py-0.5 font-mono text-muted"
                  >
                    <Tag className="h-2.5 w-2.5 opacity-70" />
                    <span>{t}</span>
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSelectedSlug(post.slug)}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider"
                style={{ color: 'var(--tn-blue)' }}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Read Post</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
