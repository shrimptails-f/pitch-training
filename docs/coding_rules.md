# コーディング規約

## 基本

- TypeScript の `strict` を有効にし、関数はコンポーネントを含め原則 `const` に代入する。例外は必要性を明確にする。
- `any` で型チェックを回避せず、外部入力や保存データは `unknown` として境界で検証する。型アサーションだけで安全とみなさない。
- 使用箇所に近い場所に置き、実績のない共通化をしない。型・関数・変数は役割が伝わる名前とする。
- MIDI ノート、Hz、cent、時間の単位を名前や型で明確にし、閾値・初期値は一元管理する。

## 名前と配置

| 対象 | 規則 | 例 |
| --- | --- | --- |
| component / screen | PascalCase.tsx | `PracticePage.tsx` |
| hook | use + PascalCase.ts | `useMicrophone.ts` |
| 型 | kebab-case.types.ts | `practice.types.ts` |
| 汎用関数 | camelCase.ts | `midiToHz.ts` |
| テスト | 対象名 + .test.ts(x) | `midiToHz.test.ts` |

boolean は `is`、`has`、`can` 等を基本とし、イベント Props は `onXxx`、内部ハンドラは `handleXxx` を使う。テストは対象の近くに置き、共通のテスト補助のみ `src/test` に置く。

## React と import

- component は表示と操作の組み立てに集中し、複雑な採点や音声処理を分離する。
- state は最小限にし、派生値は原則 render 中に計算する。`useEffect` は外部システムとの同期に使い、クリーンアップを対にする。
- `useMemo` / `useCallback` は参照の安定性または性能上の理由がある場合に使う。配列の key は安定した ID を使う。
- 型だけの import は `import type` を使う。feature 内は相対 import、外からは公開 API を使う。`@/` を `src/` に割り当てる場合は TypeScript と Vite の両方を揃える。

## UI とエラー

- Tailwind CSS を使い、標準 HTML の意味と操作を尊重する。繰り返される表現だけをコンポーネント化し、色・余白等の共通値はデザイントークンにまとめる。
- ラベル、フォーカス、キーボード操作を確保し、色だけで状態を表さない。複雑な部品は必要に応じてヘッドレス UI を検討する。
- 失敗時は利用者に回復方法を示す。ログや通知に音声データや認証情報を含めない。無視するエラーは安全な理由を明確にする。

## テストと検証

- Vitest で音程変換、問題生成、採点、統計、保存データの検証を行う。時刻・乱数・入力を固定または差し替え、経過時間と境界条件を確認する。
- UI は必要に応じ React Testing Library を使い、実装詳細より操作と表示を検証する。音声・Canvas・権限は境界で代替し、実マイク精度は実機確認する。
- Biome を lint とフォーマットに使用し、TypeScript の型チェックは別に実行する。実装後は定義された lint・フォーマット確認、テスト、型チェック、ビルドを実行する。未整備または実行できない場合は理由を報告する。
