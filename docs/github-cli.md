# GitHub CLI

WSL の `~/.config/gh` をコンテナに読み取り専用で共有する。ホスト側にディレクトリと有効な認証が必要。更新や再認証はホスト側で行う。読み取り専用マウントは GitHub API の操作権限を制限しない。

`ghp` はこのリポジトリ用の保存済み認証を使う。`ghw` は他リポジトリの読み取り用に `~/.config/gh/read-token` を使う。認証エラー時は別の認証に自動で切り替えない。Git の push 認証は切り替わらない。

コンテナの対話 Bash では自動で読み込まれる。非対話 Bash では `source /usr/local/share/gh-wrappers.bash` を実行する。ホストでは `source scripts/gh-wrappers.bash` を使える。認証の準備は [設定手順](https://qiita.com/shrimpTail/items/e47687af08cf8910d128) を参照。
