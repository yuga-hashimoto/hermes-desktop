export default {
  title: "ツール",
  subtitle: "会話中にエージェントが使用できるツールセットを有効化・無効化します",
  web: {
    label: "ウェブ検索",
    description: "ウェブを検索しURLからコンテンツを抽出",
  },
  browser: {
    label: "ブラウザ",
    description: "ウェブページのナビゲーション、クリック、入力、操作",
  },
  terminal: {
    label: "ターミナル",
    description: "シェルコマンドとスクリプトの実行",
  },
  file: {
    label: "ファイル操作",
    description: "ファイルの読み書き、検索、管理",
  },
  code_execution: {
    label: "コード実行",
    description: "Pythonとシェルコードを直接実行",
  },
  vision: { label: "ビジョン", description: "画像と視覚コンテンツの分析" },
  image_gen: {
    label: "画像生成",
    description: "DALL-Eなどのモデルで画像を生成",
  },
  tts: { label: "テキスト読み上げ", description: "テキストを音声に変換" },
  skills: {
    label: "スキル",
    description: "再利用可能なスキルの作成、管理、実行",
  },
  memory: {
    label: "メモリ",
    description: "永続的な知識の保存と呼び出し",
  },
  session_search: {
    label: "セッション検索",
    description: "過去の会話を横断検索",
  },
  clarify: {
    label: "確認質問",
    description: "必要に応じてユーザーに確認を求める",
  },
  delegation: {
    label: "委任",
    description: "並列タスク用にサブエージェントを生成",
  },
  cronjob: {
    label: "Cronジョブ",
    description: "スケジュールタスクの作成と管理",
  },
  moa: {
    label: "エージェント混合",
    description: "複数のAIモデルを連携",
  },
  todo: {
    label: "タスク計画",
    description: "複雑なタスク用のToDoリストの作成と管理",
  },
  mcpServers: "MCPサーバー",
  mcpDescription: "config.yamlで設定されたModel Context Protocolサーバー。ターミナルで<code>hermes mcp add/remove</code>で管理できます。",
  http: "HTTP",
  stdio: "stdio",
  disabled: "無効",
} as const;
