import { Match, LeagueTableItem } from '../types';

// Simulating a backend trained bot's keyword database
const BANNED_KEYWORDS = [
  'küfür', 'aptal', 'gerizekalı', 'salak', 'mal', 'bahis', 'siyaset', 'oy ver', 'parti', 
  'şerefsiz', 'hırsız', 'yasadışı', 'hakem satılmış'
];

export const moderateContent = async (text: string, type: 'CHAT' | 'FORUM'): Promise<{ allowed: boolean; reason?: string }> => {
  // Simulate network latency for the "AI Bot" to process
  await new Promise(resolve => setTimeout(resolve, 600));

  const lowerText = text.toLowerCase();
  
  // 1. Check for banned keywords (Simulating NLP classification)
  const foundBan = BANNED_KEYWORDS.find(word => lowerText.includes(word));
  
  if (foundBan) {
    return { 
      allowed: false, 
      reason: `🛡️ Moderasyon Botu: Mesajınız yasaklı içerik (${foundBan}) nedeniyle engellendi.` 
    };
  }

  // 2. Spam Detection Simulation
  if (text.length > 5 && text === text.toUpperCase()) {
    return { allowed: false, reason: "🛡️ Spam Botu: Lütfen tamamı büyük harf kullanmayınız." };
  }

  if (type === 'FORUM' && text.length < 5) {
    return { allowed: false, reason: "🛡️ Kalite Botu: Forum başlığı/içeriği çok kısa." };
  }

  // Allowed
  return { allowed: true };
};

export const generateMatchSummary = async (match: Match): Promise<string> => {
   // Simulate generation time
   await new Promise(resolve => setTimeout(resolve, 800));

   if (match.status === 'LIVE') {
     const scoreDiff = (match.homeScore || 0) - (match.awayScore || 0);
     let narrative = "Maç ortada geçiyor.";
     
     if (scoreDiff > 0) narrative = `${match.homeTeam.name} şu an avantajlı durumda ve oyunu kontrol ediyor.`;
     else if (scoreDiff < 0) narrative = `${match.awayTeam.name} deplasmanda sürpriz bir skorla önde!`;
     else narrative = "İki takım da dengeyi bozmak için fırsat kolluyor.";

     return `🤖 Maç Botu: Dakika ${match.minute}. ${narrative} Tempolu bir mücadele izliyoruz.`;
   } else if (match.status === 'FINISHED') {
     return `🤖 Maç Sonu Raporu: Karşılaşma ${match.homeScore}-${match.awayScore} skoruyla tamamlandı.`;
   }
   
   return `🤖 Ön Analiz: ${match.homeTeam.name} evinde ${match.awayTeam.name} takımını ağırlıyor. Heyecanlı bir maç olması bekleniyor.`;
};

export const generateLeagueAnalysis = async (table: LeagueTableItem[]): Promise<string> => {
   await new Promise(resolve => setTimeout(resolve, 800));
   const leader = table[0];
   return `🤖 Lig Botu Analizi: ${leader.team.name} ${leader.points} puanla liderlik koltuğunda oturuyor. İlk 5 takım arasındaki puan farkı kapanabilir, rekabet üst düzeyde.`;
}