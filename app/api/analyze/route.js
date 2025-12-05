import { NextResponse } from 'next/server';

export async function POST(req) {
  // Mock AI response för att det ska fungera direkt utan API-nyckel
  await new Promise(resolve => setTimeout(resolve, 1500)); 

  return NextResponse.json({
    source: "Demo AI (Mock)",
    score: 78,
    suggestions: [
      "Din profil saknar nyckelordet 'TypeScript' som efterfrågas ofta.",
      "Beskriv dina projektresultat mer kvantitativt.",
      "Strukturen är bra, men lägg till en sektion för 'Certifikat'."
    ]
  });
}