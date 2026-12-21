# 技術スタック

この文書は実装前の方針を示す。バージョンと依存関係の正は、導入後の `package.json` とロックファイルに置く。

## 採用方針

| 用途 | 技術 |
| --- | --- |
| UI / 言語 / ビルド | React / TypeScript / Vite |
| スタイリング | Tailwind CSS、自作 UI |
| 画面遷移・共有状態 | React Router、React state / Context |
| お手本・マイク | Web Audio API / getUserMedia |
| 基本周波数検出 | Pitchy |
| グラフ | Canvas API |
| 設定・履歴 | localStorage |
| lint / フォーマット | Biome |
| 自動テスト | Vitest、必要に応じ React Testing Library |

アプリケーション用のバックエンド、外部 API、DB サーバーは設けない。別端末への配信には静的ファイルを提供するサーバーが必要。依存はビルドに含め、実行時の外部 CDN・フォント・分析タグを使わない。LAN 内の別端末でマイクを使うには端末が信頼する HTTPS 証明書が必要。

## 未決定事項

- パッケージマネージャーは未決定。現在の Dev Container では npm を利用できる。参考先は pnpm を採用しているが、自動的に変更しない。
- HTTPS の証明書配布と LAN 公開の具体的な手順は実装時に検証する。

## 品質確認

依存追加時は用途、保守性、ライセンス、バンドルサイズ、オフライン利用を確認する。スクリプト整備後は Biome による lint・フォーマット確認、テスト、TypeScript の型チェック、ビルドを標準確認とする。Biome は型チェックの代わりにはしない。実マイクでの検出精度、遅延、入力停止、端末ごとの HTTPS は自動テストに加えて確認する。
