# 音程トレーニング

仕様は [開発仕様書](docs/pitch-training-spec.md)、実装方針は [開発ガイド](docs/README.md) を参照。現在は動作確認用の画面と音程変換のテストを用意している。練習機能は未実装。

## Dev Container

WSL と Docker Desktop を起動し、VS Code の Dev Containers 拡張でこのディレクトリを開いて「Reopen in Container」を選ぶ。Dockerfile や Compose の変更後は「Rebuild Container」を実行する。初回ビルドにはインターネット接続が必要。

コンテナ内で `task doctor` を実行して Node.js、pnpm などのツールを確認できる。`task codex` と `task claude` は承認やサンドボックスを省略するオプションで起動するため、実行内容を確認して利用する。

WSL の `~/.codex` と `~/.claude` は書き込み可能な状態で共有され、認証・設定・履歴へのコンテナからの変更はホストにも反映される。Claude は `CLAUDE_CONFIG_DIR=~/.claude` を使用し、ホストの `~/.claude.json` は直接マウントしない。ホストに認証がなければ初回ログインが必要。GitHub CLI の設定は読み取り専用で共有する（[利用方法](.agents/skills/pitch-training-git-workflow/SKILL.md)）。各ディレクトリは事前にホスト上に存在し、UID 1000 のユーザーがアクセスできる必要がある。

履歴は共有ディレクトリに残るが、作業ディレクトリのパスごとに一覧される。コンテナ内のパスは `/workspace/pitch-training` に固定され、ホストとは異なるため、ホスト側の履歴が通常の再開一覧に出ないことがある。Codex は `codex resume --all` でも検索できる。Claude Code は `cleanupPeriodDays` の設定に応じて古い履歴を削除する。

## アプリの起動と LAN 利用

コンテナ内で `pnpm install --frozen-lockfile` を実行し、`pnpm dev` で開発サーバーを起動する。Vite のポート 5173 を転送して localhost で利用する。同一 LAN の別端末でマイクを利用するには、別途 LAN に到達できる待受設定、端末から信頼される HTTPS 証明書、必要に応じたファイアウォール設定が必要。Dev Container のポート転送だけで HTTPS や LAN 公開は構成されない。設定と履歴はアクセスした端末・ブラウザごとに保存される予定。
