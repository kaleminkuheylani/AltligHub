export interface Team {
  id: number;
  name: string;
  logo: string;
}

export interface Match {
  id: number;
  homeTeam: Team;
  awayTeam: Team;
  homeScore?: number;
  awayScore?: number;
  date: string; // ISO string
  status: 'SCHEDULED' | 'LIVE' | 'FINISHED';
  league: string;
  minute?: number;
}

export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  imageUrl: string;
  source: string;
  date: string;
  isBreaking?: boolean;
}

export interface ForumPost {
  id: number;
  author: string;
  isBot?: boolean;
  botType?: 'AutoMod' | 'MatchBot' | 'LinkGuard';
  title: string;
  content: string; // Could be a link or text
  type: 'LINK' | 'TEXT' | 'MATCH_THREAD';
  upvotes: number;
  comments: number;
  timestamp: string;
  flair?: string;
}

export interface LeagueTableItem {
  position: number;
  team: Team;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  points: number;
}

export enum ViewState {
  HOME = 'HOME',
  LEAGUES = 'LEAGUES',
  FORUM = 'FORUM',
  PREMIUM = 'PREMIUM',
  MATCH_CHAT = 'MATCH_CHAT', // Deprecated but kept for compatibility
  MATCH_TUNNEL = 'MATCH_TUNNEL'
}