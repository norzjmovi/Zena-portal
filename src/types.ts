export type EraType = 'ancient' | 'medieval' | 'modern';

export interface ArticleSection {
  id: string;
  title?: string;
  content: string;
  image?: string;
  caption?: string;
  pullQuote?: {
    text: string;
    author?: string;
  };
}

export interface KeyFigure {
  id: string;
  name: string;
  amharicName?: string;
  role: string;
  lifetime: string;
  bio: string;
  image?: string;
  legacy?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  era: EraType;
  dateString: string;
  readingTime: string;
  summary: string;
  mainImage: string;
  mainImageCredit?: string;
  sections: ArticleSection[];
  keyFigures: KeyFigure[];
  legacy: string;
  didYouKnow: string[];
}

export interface ForceStats {
  name: string;
  flag?: string;
  commander: string;
  strength: string;
  casualties: string;
  details: string[];
}

export interface BattlePhase {
  time: string;
  title: string;
  description: string;
  status: 'success' | 'warning' | 'danger' | 'info';
}

export interface TacticalMapPoint {
  id: string;
  title: string;
  x: number; // percentage from left (0-100)
  y: number; // percentage from top (0-100)
  type: 'ethiopian' | 'italian' | 'key-location';
  description: string;
}

export interface Battle {
  id: string;
  name: string;
  amharicName?: string;
  date: string;
  location: string;
  overview: string;
  forces: {
    ethiopia: ForceStats;
    opponent: ForceStats;
  };
  phases: BattlePhase[];
  tacticalMap: TacticalMapPoint[];
  outcome: string;
  legacy: string;
  mythVsFact: {
    myth: string;
    fact: string;
  }[];
}

export interface TimelineEvent {
  id: string;
  year: number;
  yearDisplay: string;
  title: string;
  era: EraType | 'prehistoric';
  category: 'political' | 'military' | 'cultural' | 'religious';
  shortDescription: string;
  detailedDescription: string;
  image?: string;
  keyFigures?: string[];
  location?: string;
}

export interface GlossaryItem {
  id: string;
  term: string;
  amharic: string;
  phonetic: string;
  category: 'title' | 'military' | 'religious' | 'cultural' | 'administrative';
  definition: string;
  example?: string;
}

export interface BookmarkedArticle {
  slug: string;
  title: string;
  era: EraType;
}
