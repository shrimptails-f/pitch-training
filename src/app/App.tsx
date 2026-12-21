import { midiToHz } from '../features/practice'

export const App = () => (
  <main className="mx-auto max-w-page px-4 py-12 text-text sm:px-6">
    <p className="text-sm font-semibold text-primary">PITCH TRAINING</p>
    <h1 className="mt-2 text-page-title font-semibold">音程トレーニング</h1>
    <p className="mt-4 leading-[1.6] text-text-muted">
      お手本を聴いて、声の音程を練習するアプリです。
    </p>
    <section className="mt-8 rounded-xl border border-border bg-surface p-6">
      <h2 className="text-xl leading-[1.3] font-semibold">開発中</h2>
      <p className="mt-3 leading-[1.6] text-text-muted">
        現在は動作確認用の画面です。練習機能はこれから追加します。
      </p>
      <p className="mt-4 text-sm text-text-muted tabular-nums">
        基準音：A4 = {midiToHz(69)} Hz
      </p>
    </section>
  </main>
)
