import { useState } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Card, Badge } from '../components/ui';
import { HBSC_ARTICLES } from '../data/hbscData';

export default function HBSCPage() {
  const [selected, setSelected] = useState(HBSC_ARTICLES[0]);

  return (
    <Layout
      title="HBSC Insights"
      subtitle="Едукативен центар инспириран од Health Behaviour in School-aged Children студијата"
    >
      <Card className="mb-6 bg-gradient-to-r from-brand-500/10 to-accent-500/10 border-brand-500/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-white">HBSC International Study</h2>
            <p className="text-sm text-slate-400 mt-1">
              Меѓународно истражување за здравјето, навиките и добросостојбата на младите (11-15 год.)
              — North Macedonia учествува од 2002.
            </p>
          </div>
          <a
            href="https://www.mkhbsc.com/en/home/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-brand-400 hover:text-brand-300"
          >
            MK HBSC Platform <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-2">
          {HBSC_ARTICLES.map((article) => (
            <button
              key={article.id}
              onClick={() => setSelected(article)}
              className={`w-full text-left p-4 rounded-xl transition-all ${
                selected.id === article.id
                  ? 'bg-brand-500/20 border border-brand-500/30'
                  : 'bg-slate-800/30 hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{article.icon}</span>
                <div>
                  <p className="font-medium text-white text-sm">{article.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{article.summary}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <Card className="lg:col-span-2">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{selected.icon}</span>
              <div>
                <h2 className="text-xl font-bold text-white">{selected.title}</h2>
                <p className="text-sm text-slate-400 mt-1">{selected.summary}</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-brand-400">{selected.stat}</p>
              <p className="text-xs text-slate-500 max-w-[100px]">{selected.statLabel}</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            {selected.content.split('\n\n').map((para, i) => (
              <p key={i} className="text-slate-300 text-sm leading-relaxed mb-4 whitespace-pre-line">
                {para}
              </p>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-700/50 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-slate-500" />
            <Badge>HBSC 2021/2022</Badge>
            <span className="text-xs text-slate-500">Извор: HBSC International Study / MK HBSC</span>
          </div>
        </Card>
      </div>
    </Layout>
  );
}
