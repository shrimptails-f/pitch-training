import { midiToHz } from '../features/practice/lib/midiToHz'

export const App = () => (
  <main className="mx-auto max-w-4xl px-4 py-12 text-slate-900 sm:px-6">
    <p className="text-sm font-semibold text-blue-700">PITCH TRAINING</p>
    <h1 className="mt-2 text-3xl font-semibold">音程トレーニング</h1>
    <p className="mt-4 leading-relaxed text-slate-600">
      お手本を聴いて、声の音程を練習するアプリです。
    </p>
    <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-xl font-semibold">開発中</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        現在は動作確認用の画面です。練習機能はこれから追加します。
      </p>
      <p className="mt-4 text-sm text-slate-600">
        基準音：A4 = {midiToHz(69)} Hz
      </p>
    </section>
  </main>
)
