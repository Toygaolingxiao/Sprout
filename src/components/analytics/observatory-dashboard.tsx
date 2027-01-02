'use client';

import { useCallback, useEffect, useState } from 'react';

const TOKEN_KEY = 'sprout-observatory-token';

type Ranked = { id: string; count: number };
type PathCount = { path: string; views?: number; sessions?: number };

interface Summary {
  range: string;
  generatedAt: string;
  note?: string;
  rowCount?: number;
  kpis: {
    sessions: number;
    pageViews: number;
    affiliateClicks: number;
    toggles: number;
    checks: number;
    searches: number;
    shares: number;
    outboundClicks: number;
    dangerViews: number;
  };
  previous: Summary['kpis'];
  rates: {
    pagesPerSession: number;
    bounceRate: number;
    returningRate: number;
  };
  languages: Ranked[];
  sources: { id: string; sessions: number; views: number }[];
  campaigns: Ranked[];
  landingPages: PathCount[];
  topPages: PathCount[];
  topics: Ranked[];
  articles: Ranked[];
  outboundHosts: Ranked[];
  searchTerms: Ranked[];
  byDay: { day: string; pageViews: number; toggles: number; searches: number }[];
}

function delta(now: number, prev: number): string {
  if (prev === 0) return now === 0 ? '±0' : `+${now}`;
  const pct = Math.round(((now - prev) / prev) * 100);
  return `${pct > 0 ? '+' : ''}${pct}%`;
}

function RankTable({
  title,
  rows,
  valueKey = 'count',
}: {
  title: string;
  rows: Array<Record<string, string | number>>;
  valueKey?: string;
}) {
  return (
    <section className="border border-border p-4">
      <h2 className="text-sm font-bold">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground">なし</p>
      ) : (
        <ol className="mt-2 space-y-1 text-sm">
          {rows.map((row, i) => (
            <li key={`${row.id ?? row.path}-${i}`} className="flex justify-between gap-3">
              <span className="truncate">{String(row.id ?? row.path)}</span>
              <span className="num shrink-0">{String(row[valueKey] ?? row.sessions ?? row.views ?? 0)}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export function ObservatoryDashboard() {
  const [token, setToken] = useState('');
  const [range, setRange] = useState<'1d' | '7d' | '30d'>('7d');
  const [data, setData] = useState<Summary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(TOKEN_KEY);
      if (stored) setToken(stored);
    } catch {
      /* ignore */
    }
  }, []);

  const load = useCallback(async () => {
    if (!token.trim()) {
      setError('OBSERVATORY_TOKEN を入力してください。');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      sessionStorage.setItem(TOKEN_KEY, token.trim());
      const res = await fetch(`/api/stats/summary?range=${range}`, {
        headers: { 'x-observatory-token': token.trim() },
        cache: 'no-store',
      });
      if (res.status === 404) {
        setData(null);
        setError('トークンが違うか、OBSERVATORY_TOKEN が未設定です。');
        return;
      }
      if (!res.ok) {
        setData(null);
        setError(`取得に失敗しました (${res.status})`);
        return;
      }
      setData((await res.json()) as Summary);
    } catch {
      setError('通信に失敗しました。');
    } finally {
      setLoading(false);
    }
  }, [range, token]);

  return (
    <div className="space-y-6">
      <form
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={(e) => {
          e.preventDefault();
          void load();
        }}
      >
        <label className="flex-1 text-sm">
          Observatory token
          <input
            type="password"
            autoComplete="off"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="mt-1 w-full border border-border bg-background px-3 py-2"
          />
        </label>
        <label className="text-sm">
          期間
          <select
            value={range}
            onChange={(e) => setRange(e.target.value as '1d' | '7d' | '30d')}
            className="mt-1 block border border-border bg-background px-3 py-2"
          >
            <option value="1d">1日</option>
            <option value="7d">7日</option>
            <option value="30d">30日</option>
          </select>
        </label>
        <button
          type="submit"
          className="min-h-11 bg-[var(--brand-solid)] px-4 font-bold text-[var(--paper-solid)]"
          disabled={loading}
        >
          {loading ? '読込中…' : '表示'}
        </button>
      </form>
      <p className="text-sm text-muted-foreground">
        自社の匿名アクセスログです。Vercel のダッシュボード（Analytics）と Search Console
        は別画面です。トークンは sessionStorage にだけ置きます。
      </p>
      {error && <p className="text-sm text-[var(--shu)]">{error}</p>}
      {data && (
        <>
          {data.note && <p className="text-sm text-[var(--shu)]">{data.note}</p>}
          <p className="text-xs text-muted-foreground">
            {data.range} · {data.generatedAt}
            {typeof data.rowCount === 'number' ? ` · ${data.rowCount} rows` : ''}
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                ['セッション', data.kpis.sessions, data.previous.sessions],
                ['ページビュー', data.kpis.pageViews, data.previous.pageViews],
                ['チェック', data.kpis.toggles, data.previous.toggles],
                ['検索', data.kpis.searches, data.previous.searches],
                ['共有', data.kpis.shares, data.previous.shares],
                ['外部リンク', data.kpis.outboundClicks, data.previous.outboundClicks],
                ['アフィリエイト', data.kpis.affiliateClicks, data.previous.affiliateClicks],
                ['危険サイン閲覧', data.kpis.dangerViews, data.previous.dangerViews],
              ] as const
            ).map(([label, now, prev]) => (
              <div key={label} className="border border-border p-4">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="num mt-1 text-2xl font-black">{now}</p>
                <p className="text-xs text-muted-foreground">前期比 {delta(now, prev)}</p>
              </div>
            ))}
          </div>
          <p className="text-sm">
            1セッションあたり {data.rates.pagesPerSession.toFixed(2)} ページ · 直帰率{' '}
            {(data.rates.bounceRate * 100).toFixed(0)}% · 再訪率{' '}
            {(data.rates.returningRate * 100).toFixed(0)}%
          </p>
          <div className="grid gap-4 lg:grid-cols-2">
            <RankTable title="言語" rows={data.languages} />
            <RankTable
              title="参照元"
              rows={data.sources.map((s) => ({ id: s.id, count: s.sessions }))}
            />
            <RankTable title="キャンペーン" rows={data.campaigns} />
            <RankTable
              title="ランディング"
              rows={data.landingPages.map((p) => ({ path: p.path, count: p.sessions ?? 0 }))}
            />
            <RankTable
              title="よく見られたページ"
              rows={data.topPages.map((p) => ({ path: p.path, count: p.views ?? 0 }))}
            />
            <RankTable title="テーマ" rows={data.topics} />
            <RankTable title="記事" rows={data.articles} />
            <RankTable title="外部ホスト" rows={data.outboundHosts} />
            <RankTable title="検索語" rows={data.searchTerms} />
            <RankTable
              title="日別ページビュー"
              rows={data.byDay.map((d) => ({ id: d.day, count: d.pageViews }))}
            />
          </div>
        </>
      )}
    </div>
  );
}
