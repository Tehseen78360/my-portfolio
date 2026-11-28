import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, PenSquare, X } from 'lucide-react';
import { BlogArticle, BlogTopic } from '../types/portfolio';
import { PortfolioImage } from './PortfolioImage';

interface BlogSectionProps {
  articles: BlogArticle[];
  authorName: string;
  onWriteArticle: () => void;
}

const TOPICS: Array<'All' | BlogTopic> = [
  'All',
  'Artificial Intelligence',
  'Machine Learning',
  'Deep Learning',
  'Python Programming',
  'Data Science',
  'Technology Trends',
  'Learning Journey',
];

export const BlogSection: React.FC<BlogSectionProps> = ({
  articles,
  authorName,
  onWriteArticle,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<'All' | BlogTopic>('All');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const availableTopics = useMemo(() => {
    const present = new Set(articles.map((a) => a.topic));
    return TOPICS.filter((t) => t === 'All' || present.has(t));
  }, [articles]);

  const filteredArticles = useMemo(() => {
    if (selectedTopic === 'All') return articles;
    return articles.filter((a) => a.topic === selectedTopic);
  }, [articles, selectedTopic]);

  return (
    <section id="blog" className="py-20 lg:py-24 border-b border-[#E3E5F2] dark:border-[#1B2B47]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-[#5B4BC4] dark:text-[#B8ADF8] mb-2">
              Blog &amp; Knowledge Sharing
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B192C] dark:text-white">
              Notes on AI, Machine Learning &amp; Data Craft
            </h2>
            <p className="text-sm text-[#4A5873] dark:text-[#9CADCA] mt-2 max-w-2xl">
              Reflections, technical guides, and study notes covering Artificial Intelligence, Python programming, Data Science, and my ongoing learning journey.
            </p>
          </div>

          <button
            type="button"
            onClick={onWriteArticle}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium border border-[#DCE0EE] dark:border-[#233554] bg-white dark:bg-[#0D1B33] text-[#0B192C] dark:text-[#E8E4FA] hover:border-[#7C6AE6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <PenSquare className="w-3.5 h-3.5" />
            <span>Write New Article</span>
          </button>
        </div>

        {/* Topic Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter articles by topic"
          className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-[#EEF0F8] dark:bg-[#0D1B33] border border-[#E0E3F0] dark:border-[#1B2E4E] mb-10"
        >
          {availableTopics.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedTopic(topic)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0B192C] text-white dark:bg-[#B8ADF8] dark:text-[#07101F]'
                    : 'text-[#4A5873] hover:text-[#0B192C] dark:text-[#A5B3CC] dark:hover:text-white'
                }`}
              >
                {topic === 'All' ? 'All Topics' : topic}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col rounded-2xl overflow-hidden border border-[#E2E5F2] dark:border-[#1D2F4E] bg-white dark:bg-[#0B172B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9E92EC] dark:hover:border-[#7C6AE6]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#ECE9FA] dark:bg-[#0A1426] border-b border-[#E6E8F4] dark:border-[#1A2B48]">
                <PortfolioImage
                  src={article.image}
                  alt={article.title}
                  fallbackTitle={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  {/* Unboxed Clean Metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#596883] dark:text-[#98A7C4] mb-2.5">
                    <span className="font-medium text-[#5B4BC4] dark:text-[#B8ADF8]">
                      {article.topic}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{article.publicationDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0B192C] dark:text-white leading-snug mb-3">
                    {article.title}
                  </h3>

                  <p className="text-sm text-[#4A5873] dark:text-[#A9B8D4] leading-relaxed mb-6">
                    {article.shortDescription}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B192C] dark:text-[#C8BFF8] hover:text-[#5B4BC4] dark:hover:text-white transition-colors cursor-pointer self-start"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07101F]/75 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <article
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0C192F] border border-[#DCE0EE] dark:border-[#233554] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article reader"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 dark:bg-[#0B192C]/95 text-[#0B192C] dark:text-white border border-[#DCE0EE] dark:border-[#233554] flex items-center justify-center hover:border-[#7C6AE6] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] overflow-hidden bg-[#ECE9FA] dark:bg-[#0A1426]">
              <PortfolioImage
                src={activeArticle.image}
                alt={activeArticle.title}
                fallbackTitle={activeArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#596883] dark:text-[#98A7C4] mb-3">
                <BookOpen className="w-3.5 h-3.5 text-[#5B4BC4] dark:text-[#B8ADF8]" />
                <span className="font-medium text-[#5B4BC4] dark:text-[#B8ADF8]">
                  {activeArticle.topic}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{activeArticle.publicationDate}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>By {authorName}</span>
              </div>

              <h3
                id="article-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#0B192C] dark:text-white leading-tight mb-5"
              >
                {activeArticle.title}
              </h3>

              <p className="text-base font-medium text-[#2A3B59] dark:text-[#D9D3FA] leading-relaxed pb-6 mb-6 border-b border-[#ECEDF6] dark:border-[#182946]">
                {activeArticle.shortDescription}
              </p>

              <div className="space-y-4 text-[15px] sm:text-base text-[#354664] dark:text-[#C5D1E6] leading-relaxed">
                {activeArticle.content.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
};
