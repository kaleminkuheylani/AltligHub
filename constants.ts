import { Team, Match, NewsItem, ForumPost, LeagueTableItem } from './types';

export const TEAMS: Record<string, Team> = {
  KOCAELI: { id: 1, name: 'Kocaelispor', logo: 'https://picsum.photos/id/10/50/50' },
  SAKARYA: { id: 2, name: 'Sakaryaspor', logo: 'https://picsum.photos/id/11/50/50' },
  GOZTEPE: { id: 3, name: 'Göztepe', logo: 'https://picsum.photos/id/12/50/50' },
  ALTAY: { id: 4, name: 'Altay', logo: 'https://picsum.photos/id/13/50/50' },
  BODRUM: { id: 5, name: 'Bodrumspor', logo: 'https://picsum.photos/id/14/50/50' },
  CORUM: { id: 6, name: 'Çorum FK', logo: 'https://picsum.photos/id/15/50/50' },
  BURSA: { id: 7, name: 'Bursaspor', logo: 'https://picsum.photos/id/16/50/50' },
  ESKISEHIR: { id: 8, name: 'Eskişehirspor', logo: 'https://picsum.photos/id/17/50/50' },
};

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 1,
    title: "Transfer Yasağı Kalktı: Kocaelispor'da İmza Şov",
    summary: "Yeşil-siyahlı ekip, uzun süredir beklenen transfer tahtasını açtı ve 5 yeni oyuncuyla sözleşme imzaladı.",
    imageUrl: "https://picsum.photos/id/1015/600/300",
    source: "Ajansspor",
    date: "2 Saat önce",
    isBreaking: true
  },
  {
    id: 2,
    title: "TFF 2. Lig'de Play-Off Heyecanı Başlıyor",
    summary: "Grup maçlarının tamamlanmasıyla birlikte gözler Play-Off eşleşmelerine çevrildi.",
    imageUrl: "https://picsum.photos/id/1050/600/300",
    source: "Fanatik",
    date: "4 Saat önce"
  },
  {
    id: 3,
    title: "Altay'da Yönetim Krizi Devam Ediyor",
    summary: "Olağanüstü kongre kararı alan siyah-beyazlılarda başkan adayları netleşiyor.",
    imageUrl: "https://picsum.photos/id/1040/600/300",
    source: "Yerel Basın",
    date: "6 Saat önce"
  }
];

export const MOCK_MATCHES: Match[] = [
  {
    id: 101,
    homeTeam: TEAMS.KOCAELI,
    awayTeam: TEAMS.SAKARYA,
    homeScore: 2,
    awayScore: 1,
    status: 'LIVE',
    minute: 78,
    league: 'TFF 1. Lig',
    date: new Date().toISOString()
  },
  {
    id: 102,
    homeTeam: TEAMS.GOZTEPE,
    awayTeam: TEAMS.ALTAY,
    status: 'SCHEDULED',
    league: 'TFF 1. Lig',
    date: new Date(Date.now() + 86400000).toISOString()
  },
  {
    id: 103,
    homeTeam: TEAMS.BURSA,
    awayTeam: TEAMS.ESKISEHIR,
    homeScore: 0,
    awayScore: 0,
    status: 'FINISHED',
    league: 'TFF 2. Lig',
    date: new Date(Date.now() - 86400000).toISOString()
  }
];

export const MOCK_FORUM_POSTS: ForumPost[] = [
  {
    id: 1,
    author: "MatchBot",
    isBot: true,
    botType: "MatchBot",
    title: "MAÇ BAŞLIĞI: Kocaelispor - Sakaryaspor",
    content: "TFF 1. Lig 24. Hafta mücadelesi. Tartışma ve canlı yorumlar bu başlık altında.",
    type: 'MATCH_THREAD',
    upvotes: 142,
    comments: 89,
    timestamp: "1 saat önce",
    flair: "DERBİ"
  },
  {
    id: 2,
    author: "yesil_siyah_41",
    title: "Yeni transferin performansı hakkında ne düşünüyorsunuz?",
    content: "Bence ilk yarı çok tutuktu ama ikinci yarı açıldı.",
    type: 'TEXT',
    upvotes: 24,
    comments: 12,
    timestamp: "30 dk önce"
  },
  {
    id: 3,
    author: "AutoMod",
    isBot: true,
    botType: "AutoMod",
    title: "Haftalık 'Alt Lig' Geyik Muhabbeti Başlığı",
    content: "Bu başlık altında konu dışı sohbet edebilirsiniz. Kurallara uymayı unutmayın.",
    type: 'TEXT',
    upvotes: 5,
    comments: 156,
    timestamp: "1 gün önce",
    flair: "META"
  }
];

export const MOCK_TABLE: LeagueTableItem[] = [
  { position: 1, team: TEAMS.KOCAELI, played: 23, won: 15, drawn: 4, lost: 4, gf: 45, ga: 20, points: 49 },
  { position: 2, team: TEAMS.GOZTEPE, played: 23, won: 14, drawn: 5, lost: 4, gf: 38, ga: 15, points: 47 },
  { position: 3, team: TEAMS.SAKARYA, played: 23, won: 12, drawn: 6, lost: 5, gf: 35, ga: 22, points: 42 },
  { position: 4, team: TEAMS.BODRUM, played: 23, won: 11, drawn: 7, lost: 5, gf: 30, ga: 18, points: 40 },
  { position: 5, team: TEAMS.CORUM, played: 23, won: 10, drawn: 5, lost: 8, gf: 28, ga: 25, points: 35 },
];