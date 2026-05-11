export type AppLocale = "en" | "es" | "ja" | "pt-BR" | "zh-CN";

export type TranslationTree = {
  [key: string]: string | TranslationTree;
};
