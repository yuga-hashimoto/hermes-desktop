export default {
  title: "モデル",
  searchPlaceholder: "モデルを検索...",
  empty: "モデルはまだありません",
  noMatch: "検索に一致するモデルがありません",
  deleteConfirm: "削除しますか？",
  displayName: "表示名",
  modelId: "モデルID",
  namePlaceholder: "例: Claude Sonnet 4",
  modelIdPlaceholder: "例: anthropic/claude-sonnet-4-20250514",
  baseUrlPlaceholder: "http://localhost:1234/v1",
  subtitle:
    "モデルライブラリを管理します。ここに追加したモデルはチャットページのモデルセレクターに表示されます。",
  addModel: "モデルを追加",
  emptyHint:
    "ここにモデルを追加すると、チャットページのモデルセレクターで使用できます。設定で構成したモデルも自動的に追加されます。",
  editModel: "モデルを編集",
  update: "更新",
  deleteModelTitle: "モデルを削除",
  yes: "はい",
  no: "いいえ",
  nameRequired: "名前とモデルIDは必須です",
  customProviderHint: "カスタムまたはローカルプロバイダーの場合のみ必要",
  apiKeyLabel: "APIキー",
  apiKeyHint:
    "環境変数として保存されます。URLに基づいて対応するenvキーを選択するか、CUSTOM_API_KEYを使用します。",
} as const;
