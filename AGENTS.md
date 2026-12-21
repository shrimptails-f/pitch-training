# GitHub の参照・操作

- Bash で `source /usr/local/share/gh-wrappers.bash` を実行して利用する。非対話シェルでは明示的に読み込む。ホストでは `source scripts/gh-wrappers.bash` を利用できる。
- このリポジトリには `ghp`、他リポジトリの参照には `ghw` を使う。対象はユーザーの指定・URL・Git remote から特定し、必要に応じて `-R OWNER/REPO` を指定する。
- 認証失敗時は別の認証に切り替えず報告する。トークンや認証ファイルの内容は表示しない。
- ラッパーは Git の push 認証を切り替えない。詳細は `.agents/skills/pitch-training-git-workflow/SKILL.md` を参照する。
