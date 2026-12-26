export interface MicroCMSImage {
  url: string;
  height?: number;
  width?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}


export interface blogPage {
  id: string;
  eyecatch: MicroCMSImage;
  category: Category;
  slug: string;
  title: string;
  description: string;
  content?: string;
  tag: Tag[];
  publishedAt: string;
  updatedAt: string;
  createdAt: string;
  products?: Product[];
  thumbnailLabel?: string;
  thumbnailLabelColor?: string;
}

export type Tag = {
  id: string;
  tagName: string;
  slug: string;
  description: string;
}

export type Pages = {
  contents: blogPage[];
  totalCount: number;
  offset: number;
  limit: number;
};


export type ThemeColors = {
  fieldId: 'themeColors'

  background: string
  surface: string
  surfaceRaised: string

  hover: string
  selected: string
  border: string

  text: string
  textSecondary: string
  textMuted: string

  accent: string
  accentHover: string
  onAccent: string

  success: string
  warning: string
  error: string
  info: string
}

export type ColorTheme = {
  id: string
  createdAt: string
  updatedAt: string
  publishedAt: string
  revisedAt: string

  name: string
  slug: string
  description: string
  mode: ('Dark' | 'Light')[]
  themeColors: ThemeColors
}

export type Product = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  rakutenAd?: string;
  amazonAd?: string;
  yahooAd?: string;
};