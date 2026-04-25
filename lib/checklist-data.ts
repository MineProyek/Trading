export interface ChecklistItem {
  id: string
  text: string
  hint?: string
}

export interface ChecklistSection {
  id: string
  title: string
  subtitle?: string
  items: ChecklistItem[]
  color: 'emerald' | 'amber' | 'rose' | 'cyan'
}

export interface TradingModel {
  id: string
  name: string
  shortName: string
  description: string
  sections: ChecklistSection[]
}

export const tradingModels: TradingModel[] = [
  {
    id: 'model-1',
    name: 'Entry Flow Model 2 ICT',
    shortName: 'Model 1',
    description: 'ICT Entry Flow dengan analisa H4-Daily hingga M15',
    sections: [
      {
        id: 'market-structure',
        title: 'TENTUKAN ARAH BIAS MARKET STRUCTURE',
        subtitle: 'HIGHER TF H4-DAILY',
        color: 'emerald',
        items: [
          {
            id: 'ms-1',
            text: 'Bullish / Bearish',
            hint: 'Dalam konteks ini Bullish',
          },
          {
            id: 'ms-2',
            text: 'Validasi Break Of Structure (BOS)',
            hint: 'Konfirmasi bahwa benar arah Bullish berlanjut',
          },
          {
            id: 'ms-3',
            text: 'Tarik Area Premium dan Diskon di Swing H&L terakhir',
          },
          {
            id: 'ms-4',
            text: 'Cari POI jelas jika ada',
            hint: 'FVG, Order block, Fibonacci, Rejection block dll',
          },
        ],
      },
      {
        id: 'poi-h1',
        title: 'TENTUKAN POI DI H1',
        subtitle: 'TIMEFRAME H1',
        color: 'amber',
        items: [
          {
            id: 'poi-1',
            text: 'Cari dan Tandai POI jelas di TF H1',
            hint: 'FVG, OB, RB, dll',
          },
          {
            id: 'poi-2',
            text: 'Tunggu Harga di H1 untuk MASUK ke area diskon',
            hint: 'Jika Bias Bullish',
          },
          {
            id: 'poi-3',
            text: 'Tunggu Harga di H1 untuk MASUK ke area premium',
            hint: 'Jika Bias Bearish',
          },
          {
            id: 'poi-4',
            text: 'Jika Sudah masuk Area Premium/Diskon, tunggu REJECT kuat di Area POI',
          },
        ],
      },
      {
        id: 'execution',
        title: 'EKSEKUSI ENTRY DI M15',
        subtitle: 'Analisa apakah REJECT itu Valid',
        color: 'rose',
        items: [
          {
            id: 'exec-1',
            text: 'Sweep Liquidity sebelum reject kuat',
          },
          {
            id: 'exec-2',
            text: 'Reverse (berbalik arah) dengan WAJIB valid MSS',
            hint: 'OPSIONAL *Inverse Fair Value Gap (IFVG)*',
          },
          {
            id: 'exec-3',
            text: 'High risk entry',
            hint: 'Entry di penutupan candle MSS',
          },
          {
            id: 'exec-4',
            text: 'Low risk entry',
            hint: 'Entry di Area FVG jika ada',
          },
        ],
      },
      {
        id: 'risk-management',
        title: 'RISK MANAGEMENT',
        subtitle: 'SL & TP Setup',
        color: 'cyan',
        items: [
          {
            id: 'rm-1',
            text: 'Tarik SL terlebih dulu, SL taruh dibawah swing terakhir',
          },
          {
            id: 'rm-2',
            text: 'Jika SL sudah ditentukan, TARIK TP DENGAN RASIO 3 KALI SL',
            hint: 'RR 1:3',
          },
        ],
      },
    ],
  },
  {
    id: 'model-2',
    name: 'New Entry Flow (Metode 2)',
    shortName: 'Model 2',
    description: 'Entry flow dengan konfirmasi struktur 4H dan MSS di 15m',
    sections: [
      {
        id: 'syarat-ketentuan',
        title: 'SYARAT & KETENTUAN',
        subtitle: 'Konfirmasi sebelum entry',
        color: 'emerald',
        items: [
          {
            id: 'sk-1',
            text: 'Struktur 4h Jelas',
            hint: 'Higher Low, Higher High, BOS',
          },
          {
            id: 'sk-2',
            text: 'Efficiency',
            hint: 'Struktur sudah efisien',
          },
          {
            id: 'sk-3',
            text: 'Imbalance',
            hint: 'Harga menuju area Imbalance/FVG',
          },
          {
            id: 'sk-4',
            text: 'Liquidity Sweep',
            hint: 'Sudah mengambil Liquidity',
          },
          {
            id: 'sk-5',
            text: 'Rejection',
            hint: 'Harga menolak kuat salah satu PD Array',
          },
          {
            id: 'sk-6',
            text: 'Premium & Discount (Opsional)',
            hint: 'Harga sudah berada diarea tersebut. Long(Discount) Short(Premium)',
          },
        ],
      },
      {
        id: 'cara-entry',
        title: 'CARA ENTRY',
        subtitle: 'Eksekusi trading',
        color: 'amber',
        items: [
          {
            id: 'ce-1',
            text: 'Follow the Trend',
            hint: 'Long (Bullish), Short (Bearish)',
          },
          {
            id: 'ce-2',
            text: 'Market Structure Shift',
            hint: 'Tunggu adanya MSS KUAT di timeframe 15m',
          },
          {
            id: 'ce-3',
            text: 'Entry',
            hint: 'Market Order / FVG terdekat',
          },
          {
            id: 'ce-4',
            text: 'Stoploss',
            hint: 'Di bawah Swinglow terakhir',
          },
          {
            id: 'ce-5',
            text: 'Take Profit',
            hint: 'Take Profit di PD Array terdekat dengan Risk to Reward 1:3',
          },
        ],
      },
    ],
  },
]

// Legacy export for backwards compatibility
export const tradingChecklist = tradingModels[0].sections
