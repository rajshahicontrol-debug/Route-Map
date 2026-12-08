import { STATION_BY_CODE, Station } from './stations';

export type GaugeType = 'BG' | 'MG' | 'DG';
export type TrackType = 'single' | 'double' | 'chord';

export interface SpeedLimitSpec {
  maxKmH: number;
  prescribedKmH: number;
}

export interface SpeedSection {
  id: string;
  nameBn: string;
  nameEn: string;
  isDualGauge: boolean;
  bg?: SpeedLimitSpec;
  mg?: SpeedLimitSpec;
  downBg?: SpeedLimitSpec;
  noteBn?: string;
}

export interface RailwayBridge {
  id: string;
  nameBn: string;
  nameEn: string;
  fromCode: string;
  toCode: string;
  riverBn: string;
  lengthNote?: string;
}

export interface TrackEdge {
  id: string;
  from: string;
  to: string;
  distanceKm: number;
  trackType: TrackType;
  sectionId: string;
  curveOffset?: number;
  bridgeId?: string;
}

export interface RailwayRoute {
  id: string;
  number: number;
  nameBn: string;
  nameEn: string;
  gauge: GaugeType;
  totalDistanceKm: number;
  color: string;
  stationCodes: string[];
  speedSectionIds: string[];
  hasDoubleLine?: boolean;
  noteBn?: string;
}

export const SPEED_SECTIONS: SpeedSection[] = [
  {
    id: 'kln-dt',
    nameBn: 'খুলনা – দৌলতপুর',
    nameEn: 'Khulna – Daulatpur',
    isDualGauge: false,
    bg: { maxKmH: 80, prescribedKmH: 75 },
  },
  {
    id: 'dt-js',
    nameBn: 'দৌলতপুর – যশোর',
    nameEn: 'Daulatpur – Jashore',
    isDualGauge: false,
    bg: { maxKmH: 80, prescribedKmH: 75 },
    noteBn: 'সিঙ্গিয়া ২ নং লুপ লাইনে কার্ভের কারণে ৭০ কিঃমিঃ/ঘণ্টা',
  },
  {
    id: 'js-dsnj',
    nameBn: 'যশোর – দর্শনা জংশন',
    nameEn: 'Jashore – Darsana Jn',
    isDualGauge: false,
    bg: { maxKmH: 100, prescribedKmH: 95 },
  },
  {
    id: 'dsnj-dsnb',
    nameBn: 'দর্শনা জংশন – দর্শনা বর্ডার',
    nameEn: 'Darsana Jn – Darsana Border',
    isDualGauge: false,
    bg: { maxKmH: 50, prescribedKmH: 50 },
  },
  {
    id: 'dsnj-co',
    nameBn: 'দর্শনা জংশন – চুয়াডাঙ্গা',
    nameEn: 'Darsana Jn – Chuadanga',
    isDualGauge: false,
    bg: { maxKmH: 100, prescribedKmH: 95 },
    downBg: { maxKmH: 85, prescribedKmH: 80 },
    noteBn: 'আপ লাইনে ১০০/৯৫ ও ডাউন লাইনে ৮৫/৮০; জয়রামপুর–চুয়াডাঙ্গা ব্ল্যাক কটন সয়েল ৫০ কিঃমিঃ',
  },
  {
    id: 'co-pdb',
    nameBn: 'চুয়াডাঙ্গা – পোড়াদহ জং',
    nameEn: 'Chuadanga – Poradah Jn',
    isDualGauge: false,
    bg: { maxKmH: 85, prescribedKmH: 80 },
  },
  {
    id: 'pdb-isd',
    nameBn: 'পোড়াদহ জং – ঈশ্বরদী জং',
    nameEn: 'Poradah Jn – Ishwardi Jn',
    isDualGauge: false,
    bg: { maxKmH: 85, prescribedKmH: 80 },
    noteBn: 'ভেড়ামারা–পাকশী হার্ডিঞ্জ সেতুর উপর গতিসীমা ৪০ কিঃমিঃ/ঘণ্টা',
  },
  {
    id: 'isd-isdb',
    nameBn: 'ঈশ্বরদী জং – ঈশ্বরদী বাইপাস',
    nameEn: 'Ishwardi Jn – Ishwardi Bypass',
    isDualGauge: false,
    bg: { maxKmH: 70, prescribedKmH: 65 },
  },
  {
    id: 'isd-stu',
    nameBn: 'ঈশ্বরদী বাইপাস – আব্দুলপুর – সান্তাহার জং',
    nameEn: 'Ishwardi Bypass – Abdulpur – Santahar Jn',
    isDualGauge: true,
    bg: { maxKmH: 100, prescribedKmH: 95 },
    mg: { maxKmH: 85, prescribedKmH: 80 },
    noteBn: 'অপর্যাপ্ত ব্যালাস্ট কুশন ও স্লিপারের কারণে বিজি ৯০ / এমজি ৮০ কিঃমিঃ',
  },
  {
    id: 'stu-pbt',
    nameBn: 'সান্তাহার জং – পার্বতীপুর জং',
    nameEn: 'Santahar Jn – Parbatipur Jn',
    isDualGauge: true,
    bg: { maxKmH: 100, prescribedKmH: 95 },
    mg: { maxKmH: 85, prescribedKmH: 80 },
    noteBn: 'ব্যালাস্ট কুশন ও স্লিপারের কারণে বিজি ৯০ / এমজি ৮০ কিঃমিঃ',
  },
  {
    id: 'pbt-clh',
    nameBn: 'পার্বতীপুর – চিলাহাটি',
    nameEn: 'Parbatipur – Chilahati',
    isDualGauge: false,
    bg: { maxKmH: 80, prescribedKmH: 80 },
  },
  {
    id: 'aup-rjhi',
    nameBn: 'আব্দুলপুর জং – রাজশাহী',
    nameEn: 'Abdulpur Jn – Rajshahi',
    isDualGauge: false,
    bg: { maxKmH: 80, prescribedKmH: 80 },
  },
  {
    id: 'rjhi-cnbj',
    nameBn: 'রাজশাহী – চাঁপাইনবাবগঞ্জ',
    nameEn: 'Rajshahi – Chapainawabganj',
    isDualGauge: false,
    bg: { maxKmH: 80, prescribedKmH: 80 },
    noteBn: 'রাজশাহী – রাজশাহী কোর্ট শহর এলাকায় নির্ধারিত গতি ৫০ কিঃমিঃ/ঘণ্টা',
  },
  {
    id: 'auab-rip',
    nameBn: 'আমনুরা – রহনপুর',
    nameEn: 'Amnura – Rohanpur',
    isDualGauge: false,
    bg: { maxKmH: 80, prescribedKmH: 80 },
  },
  {
    id: 'isdb-joi',
    nameBn: 'ঈশ্বরদী বাইপাস – মাঝগ্রাম – জামতৈল',
    nameEn: 'Ishwardi Bypass – Majhgram – Jamtoil',
    isDualGauge: true,
    bg: { maxKmH: 100, prescribedKmH: 95 },
    mg: { maxKmH: 85, prescribedKmH: 80 },
    noteBn: 'ভাঙ্গুড়া–চাটমোহর অংশে ৫০ কিঃমিঃ; সাধারণভাবে বিজি ৯০ / এমজি ৮০ কিঃমিঃ',
  },
  {
    id: 'joi-sjyb',
    nameBn: 'জামতৈল – সিরাজগঞ্জ বাজার',
    nameEn: 'Jamtoil – Sirajganj Bazar',
    isDualGauge: false,
    bg: { maxKmH: 70, prescribedKmH: 65 },
    noteBn: 'অনিয়মিত কার্ভের কারণে নিয়ন্ত্রিত গতি ২০ কিঃমিঃ/ঘণ্টা',
  },
  {
    id: 'joi-sybd',
    nameBn: 'জামতৈল – সয়দাবাদ',
    nameEn: 'Jamtoil – Saydabad',
    isDualGauge: true,
    bg: { maxKmH: 100, prescribedKmH: 95 },
    mg: { maxKmH: 85, prescribedKmH: 80 },
    noteBn: 'অপর্যাপ্ত ব্যালাস্টের কারণে বিজি ৯০ / এমজি ৮০ কিঃমিঃ',
  },
  {
    id: 'sybd-ibbd',
    nameBn: 'সয়দাবাদ – ইব্রাহীমাবাদ (যমুনা রেল সেতু)',
    nameEn: 'Saydabad – Ibrahimabad (Jamuna Railway Bridge)',
    isDualGauge: true,
    bg: { maxKmH: 120, prescribedKmH: 100 },
    mg: { maxKmH: 100, prescribedKmH: 80 },
  },
  {
    id: 'ibbd-jyr',
    nameBn: 'ইব্রাহীমাবাদ – জয়দেবপুর',
    nameEn: 'Ibrahimabad – Joydebpur',
    isDualGauge: true,
    bg: { maxKmH: 80, prescribedKmH: 80 },
    mg: { maxKmH: 80, prescribedKmH: 75 },
  },
  {
    id: 'jyr-da',
    nameBn: 'জয়দেবপুর – টঙ্গী – ঢাকা',
    nameEn: 'Joydebpur – Tongi – Dhaka',
    isDualGauge: true,
    bg: { maxKmH: 65, prescribedKmH: 62 },
    mg: { maxKmH: 65, prescribedKmH: 62 },
    noteBn: 'জয়দেবপুর–তেজগাঁও ৬২ কিঃমিঃ ও তেজগাঁও–ঢাকা ৪৫ কিঃমিঃ/ঘণ্টা',
  },
  {
    id: 'mzra-dhcr',
    nameBn: 'মাঝগ্রাম – পাবনা – ঢালারচর',
    nameEn: 'Majhgram – Pabna – Dhalarchar',
    isDualGauge: false,
    bg: { maxKmH: 80, prescribedKmH: 50 },
  },
  {
    id: 'pdb-pcj',
    nameBn: 'পোড়াদহ জং – কুষ্টিয়া – পাঁচুরিয়া জং',
    nameEn: 'Poradah Jn – Kushtia – Pachuria Jn',
    isDualGauge: false,
    bg: { maxKmH: 85, prescribedKmH: 80 },
    noteBn: 'কুষ্টিয়া কোর্ট–চড়াইকোল ৬৫ ও কালুখালি–সূর্যনগর ৭০ কিঃমিঃ/ঘণ্টা',
  },
  {
    id: 'pcj-glb',
    nameBn: 'পাঁচুরিয়া – গোয়ালন্দ বাজার',
    nameEn: 'Pachuria – Goalundo Bazar',
    isDualGauge: false,
    bg: { maxKmH: 50, prescribedKmH: 50 },
  },
  {
    id: 'glb-gl',
    nameBn: 'গোয়ালন্দ বাজার – গোয়ালন্দঘাট',
    nameEn: 'Goalundo Bazar – Goalundo Ghat',
    isDualGauge: false,
    bg: { maxKmH: 30, prescribedKmH: 30 },
  },
  {
    id: 'pcj-bhgj',
    nameBn: 'পাঁচুরিয়া – ফরিদপুর – ভাঙ্গা জং',
    nameEn: 'Pachuria – Faridpur – Bhanga Jn',
    isDualGauge: false,
    bg: { maxKmH: 85, prescribedKmH: 80 },
  },
  {
    id: 'bhgj-da',
    nameBn: 'ভাঙ্গা জং – পদ্মা সেতু – ঢাকা',
    nameEn: 'Bhanga Jn – Padma Bridge – Dhaka',
    isDualGauge: false,
    bg: { maxKmH: 114, prescribedKmH: 105 },
    noteBn: 'মাওয়া–গেন্ডারিয়া ১০০/৯৫ ও গেন্ডারিয়া–ঢাকা ৪৫–৮০ কিঃমিঃ/ঘণ্টা',
  },
  {
    id: 'klhi-bytg',
    nameBn: 'কালুখালি – কাসিয়ানী – ভাটিয়াপাড়া ঘাট',
    nameEn: 'Kalukhali – Kasiani – Bhatiapara Ghat',
    isDualGauge: false,
    bg: { maxKmH: 85, prescribedKmH: 80 },
    noteBn: 'ঘোড়াখালি–সাতৈর সেতু ৫৮আর-এ অস্থায়ী গতিসীমা ১০ কিঃমিঃ',
  },
  {
    id: 'ksni-gobr',
    nameBn: 'কাসিয়ানী – গোপালগঞ্জ – গোবরা',
    nameEn: 'Kasiani – Gopalganj – Gobra',
    isDualGauge: false,
    bg: { maxKmH: 60, prescribedKmH: 60 },
  },
  {
    id: 'ptl-moga',
    nameBn: 'ফুলতলা – রূপসা সেতু – মোংলা',
    nameEn: 'Phultala – Rupsha Bridge – Mongla',
    isDualGauge: false,
    bg: { maxKmH: 120, prescribedKmH: 80 },
    noteBn: 'ভাগা–দ্বিগরাজ সেতু ১২১-এ গতিসীমা ৬০ কিঃমিঃ/ঘণ্টা',
  },
  {
    id: 'sgn-ksni',
    nameBn: 'সিঙ্গিয়া / রূপদিয়া – পদ্মবিলা – নড়াইল – কাসিয়ানী',
    nameEn: 'Singia / Rupdia – Padmabila – Narail – Kasiani',
    isDualGauge: false,
    bg: { maxKmH: 100, prescribedKmH: 95 },
  },
  {
    id: 'ksni-bhgj',
    nameBn: 'কাসিয়ানী জং – ভাঙ্গা জং',
    nameEn: 'Kasiani Jn – Bhanga Jn',
    isDualGauge: false,
    bg: { maxKmH: 100, prescribedKmH: 95 },
  },
  {
    id: 'js-ben',
    nameBn: 'যশোর – বেনাপোল',
    nameEn: 'Jashore – Benapole',
    isDualGauge: false,
    bg: { maxKmH: 50, prescribedKmH: 50 },
  },
  {
    id: 'stu-bnrp',
    nameBn: 'সান্তাহার – বগুড়া – বোনারপাড়া',
    nameEn: 'Santahar – Bogura – Bonarpara',
    isDualGauge: false,
    mg: { maxKmH: 75, prescribedKmH: 70 },
  },
  {
    id: 'bnrp-kna',
    nameBn: 'বোনারপাড়া – গাইবান্ধা – কাউনিয়া',
    nameEn: 'Bonarpara – Gaibandha – Kaunia',
    isDualGauge: false,
    mg: { maxKmH: 65, prescribedKmH: 62 },
  },
  {
    id: 'tmi-blg',
    nameBn: 'ত্রিমোহনী – বালাসীঘাট',
    nameEn: 'Trimohani – Balasi Ghat',
    isDualGauge: false,
    mg: { maxKmH: 15, prescribedKmH: 15 },
  },
  {
    id: 'kna-pbt',
    nameBn: 'কাউনিয়া – রংপুর – পার্বতীপুর',
    nameEn: 'Kaunia – Rangpur – Parbatipur',
    isDualGauge: false,
    mg: { maxKmH: 72, prescribedKmH: 67 },
  },
  {
    id: 'pbt-ble',
    nameBn: 'পার্বতীপুর – দিনাজপুর – বিরল',
    nameEn: 'Parbatipur – Dinajpur – Biral',
    isDualGauge: true,
    bg: { maxKmH: 80, prescribedKmH: 75 },
    mg: { maxKmH: 70, prescribedKmH: 65 },
  },
  {
    id: 'kcq-pcgh',
    nameBn: 'কাঞ্চন জং – ঠাকুরগাঁও – পঞ্চগড়',
    nameEn: 'Kanchan Jn – Thakurgaon – Panchagarh',
    isDualGauge: true,
    bg: { maxKmH: 80, prescribedKmH: 75 },
    mg: { maxKmH: 70, prescribedKmH: 65 },
  },
  {
    id: 'kna-lmh',
    nameBn: 'কাউনিয়া – তিস্তা সেতু – লালমনিরহাট',
    nameEn: 'Kaunia – Teesta Bridge – Lalmonirhat',
    isDualGauge: false,
    mg: { maxKmH: 65, prescribedKmH: 62 },
  },
  {
    id: 'lmh-bqx',
    nameBn: 'লালমনিরহাট – পাটগ্রাম – বুড়িমারী',
    nameEn: 'Lalmonirhat – Patgram – Burimari',
    isDualGauge: false,
    mg: { maxKmH: 80, prescribedKmH: 75 },
  },
  {
    id: 'tta-krm',
    nameBn: 'তিস্তা – কুড়িগ্রাম',
    nameEn: 'Teesta – Kurigram',
    isDualGauge: false,
    mg: { maxKmH: 55, prescribedKmH: 50 },
  },
  {
    id: 'krm-rama',
    nameBn: 'কুড়িগ্রাম – রমনাবাজার',
    nameEn: 'Kurigram – Ramna Bazar',
    isDualGauge: false,
    mg: { maxKmH: 30, prescribedKmH: 30 },
    noteBn: 'ক্ষয়প্রাপ্ত রেল ও ট্র্যাক পুনর্বাসন চলমান থাকায় নিয়ন্ত্রিত গতি ২০ কিঃমিঃ/ঘণ্টা',
  },
];

export const SPEED_SECTION_BY_ID: Record<string, SpeedSection> = Object.fromEntries(
  SPEED_SECTIONS.map((s) => [s.id, s])
);

export const RAILWAY_BRIDGES: RailwayBridge[] = [
  {
    id: 'padma',
    nameBn: 'পদ্মা সেতু',
    nameEn: 'Padma Bridge',
    fromCode: 'PDMA',
    toCode: 'MAW',
    riverBn: 'পদ্মা নদী',
    lengthNote: '৬.১৫ কিঃমিঃ',
  },
  {
    id: 'jamuna',
    nameBn: 'যমুনা রেল সেতু',
    nameEn: 'Jamuna Railway Bridge',
    fromCode: 'SYBD',
    toCode: 'IBBD',
    riverBn: 'যমুনা নদী',
    lengthNote: '৪.৮ কিঃমিঃ',
  },
  {
    id: 'teesta',
    nameBn: 'তিস্তা রেল সেতু',
    nameEn: 'Teesta Railway Bridge',
    fromCode: 'KNA',
    toCode: 'TTA',
    riverBn: 'তিস্তা নদী',
  },
  {
    id: 'rupsha',
    nameBn: 'রূপসা রেল সেতু',
    nameEn: 'Rupsha Railway Bridge',
    fromCode: 'MDNR',
    toCode: 'KTKL',
    riverBn: 'রূপসা নদী',
    lengthNote: '৫.১৩ কিঃমিঃ',
  },
  {
    id: 'hardinge',
    nameBn: 'হার্ডিঞ্জ ব্রিজ',
    nameEn: 'Hardinge Bridge',
    fromCode: 'PEY',
    toCode: 'BYM',
    riverBn: 'পদ্মা নদী',
    lengthNote: '১.৮ কিঃমিঃ',
  },
];

export const ROUTES: RailwayRoute[] = [
  {
    id: 'kln-dsnj',
    number: 1,
    nameBn: 'খুলনা – যশোর – দর্শনা জংশন',
    nameEn: 'Khulna – Jashore – Darsana Jn',
    gauge: 'BG',
    totalDistanceKm: 126.25,
    color: '#0F766E',
    stationCodes: [
      'KLN','KLNJ','DTZ','DT','PTL','BEZ','NAP','CGT','SGN','RDA','JS','JSC',
      'MEN','BBZR','MBRG','SXY','KCPR','SDX','ABC','ULF','DSNH','DSNJ'
    ],
    speedSectionIds: ['kln-dt', 'dt-js', 'js-dsnj'],
  },
  {
    id: 'dsnj-isd',
    number: 2,
    nameBn: 'দর্শনা – পোড়াদহ – ঈশ্বরদী জং',
    nameEn: 'Darsana – Poradah – Ishwardi Jn',
    gauge: 'BG',
    totalDistanceKm: 79.56,
    color: '#1D4ED8',
    hasDoubleLine: true,
    stationCodes: [
      'DSN','DSNJ','JRP','CO','MMPR','MSG','ADG','HS','PDB','MIP','BYM','PEY','ISD'
    ],
    speedSectionIds: ['dsnj-dsnb', 'dsnj-co', 'co-pdb', 'pdb-isd'],
    noteBn: 'আব্দুলপুর–দর্শনা জং ডাবল লাইন ও পাকশী–ভেড়ামারা হার্ডিঞ্জ ব্রিজ',
  },
  {
    id: 'isd-stu',
    number: 3,
    nameBn: 'ঈশ্বরদী – আব্দুলপুর – সান্তাহার জং',
    nameEn: 'Ishwardi – Abdulpur – Santahar Jn',
    gauge: 'DG',
    totalDistanceKm: 78.45,
    color: '#047857',
    hasDoubleLine: true,
    stationCodes: [
      'ISD','ISDB','AZGR','AUP','MI','YSP','NTE','VVP','NGQ','MGA',
      'BKTA','AHG','ATI','SHGA','RGR','HLHT','STUG','STU'
    ],
    speedSectionIds: ['isd-isdb', 'isd-stu'],
    noteBn: 'আব্দুলপুর–ঈশ্বরদী ও সান্তাহার গুডস–সান্তাহার ডাবল লাইন; বিজি ও এমজি ডুয়েল গেজ',
  },
  {
    id: 'stu-pbt',
    number: 4,
    nameBn: 'সান্তাহার জং – পার্বতীপুর জং',
    nameEn: 'Santahar Jn – Parbatipur Jn',
    gauge: 'DG',
    totalDistanceKm: 95.95,
    color: '#0369A1',
    stationCodes: [
      'STU','CHGM','TLP','JFR','ACP','JMJ','JY','PIB','BGZA','HL',
      'DGPR','BARP','PLB','BBP','PBT'
    ],
    speedSectionIds: ['stu-pbt'],
  },
  {
    id: 'pbt-clh',
    number: 5,
    nameBn: 'পার্বতীপুর – সৈয়দপুর – চিলাহাটি',
    nameEn: 'Parbatipur – Saidpur – Chilahati',
    gauge: 'BG',
    totalDistanceKm: 67.30,
    color: '#4338CA',
    stationCodes: ['PBT','BFC','SDP','KHRN','DWN','NPC','NPA','TRBI','DOM','MRJN','CLH'],
    speedSectionIds: ['pbt-clh'],
  },
  {
    id: 'aup-cnbj',
    number: 6,
    nameBn: 'আব্দুলপুর – রাজশাহী – আমনুরা – চাঁপাইনবাবগঞ্জ',
    nameEn: 'Abdulpur – Rajshahi – Amnura – Chapainawabganj',
    gauge: 'BG',
    totalDistanceKm: 90.96,
    color: '#B45309',
    stationCodes: [
      'AUP','LMX','ARZ','NDGC','SDRD','BPI','HRY','RJHT','RJHI','RJHC',
      'STY','CBNR','KKHT','LTNR','AUAB','AUA','CNBJ'
    ],
    speedSectionIds: ['aup-rjhi', 'rjhi-cnbj'],
  },
  {
    id: 'aua-rip',
    number: 7,
    nameBn: 'আমনুরা বাইপাস / জং – রহনপুর',
    nameEn: 'Amnura – Rohanpur',
    gauge: 'BG',
    totalDistanceKm: 26.56,
    color: '#C2410C',
    stationCodes: ['AUAB','AUA','NIPR','NHL','GBC','RIP'],
    speedSectionIds: ['auab-rip'],
    noteBn: 'আমনুরা বাইপাস হয়ে ২৬.৫৬ কিঃমিঃ (আমনুরা জং–রহনপুর ২৫.১৬ কিঃমিঃ)',
  },
  {
    id: 'isd-joi-sjyb',
    number: 8,
    nameBn: 'ঈশ্বরদী – মাঝগ্রাম – জামতৈল – সিরাজগঞ্জ বাজার',
    nameEn: 'Ishwardi – Majhgram – Jamtoil – Sirajganj Bazar',
    gauge: 'DG',
    totalDistanceKm: 80.80,
    color: '#6D28D9',
    stationCodes: [
      'ISD','ISDB','MZRA','MODI','GFB','CMO','GAK','BOO','BRBE','SNG',
      'DIS','LMR','ULP','SOV','JOI','SJY','SJYB'
    ],
    speedSectionIds: ['isd-isdb', 'isdb-joi', 'joi-sjyb'],
    noteBn: 'মাঝগ্রাম থেকে ঈশ্বরদী জং (কর্ড) ও ঈশ্বরদী বাইপাস (সরাসরি) উভয় সংযোগ আছে',
  },
  {
    id: 'joi-da',
    number: 9,
    nameBn: 'জামতৈল – যমুনা রেল সেতু – টঙ্গী – ঢাকা',
    nameEn: 'Jamtoil – Jamuna Bridge – Tongi – Dhaka',
    gauge: 'DG',
    totalDistanceKm: 137.90,
    color: '#7C3AED',
    stationCodes: [
      'JOI','SMA','SYBD','IBBD','TAGL','MHRA','MZRP','HTCT','MOCK',
      'JYR','DRM','TGI','DABB','DACT','BNNI','TJN','DA'
    ],
    speedSectionIds: ['joi-sybd', 'sybd-ibbd', 'ibbd-jyr', 'jyr-da'],
  },
  {
    id: 'mzra-dhcr',
    number: 10,
    nameBn: 'মাঝগ্রাম – পাবনা – ঢালারচর',
    nameEn: 'Majhgram – Pabna – Dhalarchar',
    gauge: 'BG',
    totalDistanceKm: 78.12,
    color: '#0D9488',
    stationCodes: ['MZRA','DSRA','TBNA','PBNA','RUGR','DUBA','TNBD','SRJP','KSPR','BDHT','DHCR'],
    speedSectionIds: ['mzra-dhcr'],
  },
  {
    id: 'pdb-gl',
    number: 11,
    nameBn: 'পোড়াদহ – কুষ্টিয়া – রাজবাড়ী – গোয়ালন্দঘাট',
    nameEn: 'Poradah – Kushtia – Rajbari – Goalundo Ghat',
    gauge: 'BG',
    totalDistanceKm: 86.88,
    color: '#BE123C',
    stationCodes: ['PDB','JG','KSTC','KST','CKF','CCY','KHK','MCP','PAG','KLHI','BGI','SJE','RB','PCJ','GLB','GL'],
    speedSectionIds: ['pdb-pcj', 'pcj-glb', 'glb-gl'],
  },
  {
    id: 'pcj-bhgj-da',
    number: 12,
    nameBn: 'পাঁচুরিয়া – ফরিদপুর – ভাঙ্গা – পদ্মা সেতু – ঢাকা',
    nameEn: 'Pachuria – Faridpur – Bhanga – Padma Bridge – Dhaka',
    gauge: 'BG',
    totalDistanceKm: 138.74,
    color: '#E11D48',
    stationCodes: [
      'PCJ','KKX','BVF','AIB','AMKR','FDP','GRCS','BKDA','TLMA','PKXA',
      'BNGA','BHGJ','SHCR','PDMA','MAW','SRNR','NMTL','KRNJ','GNDR','DA'
    ],
    speedSectionIds: ['pcj-bhgj', 'bhgj-da'],
  },
  {
    id: 'klhi-gobr',
    number: 13,
    nameBn: 'কালুখালি – মধুখালি – কাসিয়ানী – গোপালগঞ্জ – গোবরা',
    nameEn: 'Kalukhali – Madhukhali – Kasiani – Gobra',
    gauge: 'BG',
    totalDistanceKm: 114.14,
    color: '#9333EA',
    stationCodes: [
      'KLHI','RMDA','BHPR','AKDI','NLGM','MDKJ','GRKL','SATR','BOMR',
      'SHRL','BMPN','BYSR','KSNI','CHPT','CHBG','CHDL','GPLJ','KATA','GOBR'
    ],
    speedSectionIds: ['klhi-bytg', 'ksni-gobr'],
  },
  {
    id: 'ksni-bytg',
    number: 14,
    nameBn: 'কাসিয়ানী – ভাটিয়াপাড়া ঘাট',
    nameEn: 'Kasiani – Bhatiapara Ghat',
    gauge: 'BG',
    totalDistanceKm: 3.59,
    color: '#A21CAF',
    stationCodes: ['KSNI','BYTG'],
    speedSectionIds: ['klhi-bytg'],
  },
  {
    id: 'ptl-moga',
    number: 15,
    nameBn: 'ফুলতলা – রূপসা রেল সেতু – মোংলা',
    nameEn: 'Phultala – Rupsha Bridge – Mongla',
    gauge: 'BG',
    totalDistanceKm: 64.77,
    color: '#0891B2',
    stationCodes: ['PTL','ARGT','MDNR','KTKL','CHTB','BHGA','DRAG','MOGP','MOGA'],
    speedSectionIds: ['ptl-moga'],
  },
  {
    id: 'sgn-bhgj',
    number: 16,
    nameBn: 'সিঙ্গিয়া / রূপদিয়া – পদ্মবিলা – নড়াইল – ভাঙ্গা জং',
    nameEn: 'Singia / Rupdia – Padmabila – Narail – Bhanga Jn',
    gauge: 'BG',
    totalDistanceKm: 80.91,
    color: '#0284C7',
    stationCodes: ['RDA','SGN','PMBL','JMDA','NARL','LHGR','KSNI','MHSR','MSDP','NGRK','BHGJ'],
    speedSectionIds: ['sgn-ksni', 'ksni-bhgj'],
    noteBn: 'সিঙ্গিয়া–পদ্মবিলা–ভাঙ্গা ৮০.৯১ কিঃমিঃ; রূপদিয়া–পদ্মবিলা–ভাঙ্গা ৮৪.৪৬ কিঃমিঃ',
  },
  {
    id: 'js-ben',
    number: 17,
    nameBn: 'যশোর – বেনাপোল',
    nameEn: 'Jashore – Benapole',
    gauge: 'BG',
    totalDistanceKm: 35.02,
    color: '#16A34A',
    stationCodes: ['JS','JCG','NBN','BEN'],
    speedSectionIds: ['js-ben'],
  },
  {
    id: 'stu-bnrp',
    number: 18,
    nameBn: 'সান্তাহার – বগুড়া – বোনারপাড়া জং',
    nameEn: 'Santahar – Bogura – Bonarpara Jn',
    gauge: 'MG',
    totalDistanceKm: 82.52,
    color: '#D97706',
    stationCodes: [
      'STU','ADM','NTP','AFNR','TOA','PCPM','KFO','BGC','GBL',
      'SUO','SADC','VPA','STX','SLMR','MMJ','BNRP'
    ],
    speedSectionIds: ['stu-bnrp'],
  },
  {
    id: 'bnrp-kna',
    number: 19,
    nameBn: 'বোনারপাড়া – গাইবান্ধা – কাউনিয়া জং',
    nameEn: 'Bonarpara – Gaibandha – Kaunia Jn',
    gauge: 'MG',
    totalDistanceKm: 68.65,
    color: '#EA580C',
    stationCodes: ['BNRP','BKW','TMI','GBH','KPLA','KMW','NLG','BMV','HNJ','CON','PRC','ADU','KNA'],
    speedSectionIds: ['bnrp-kna'],
  },
  {
    id: 'tmi-blg',
    number: 20,
    nameBn: 'ত্রিমোহনী জং – বালাসীঘাট',
    nameEn: 'Trimohani Jn – Balasi Ghat',
    gauge: 'MG',
    totalDistanceKm: 10.0,
    color: '#9A3412',
    stationCodes: ['TMI','ANBR','KPRA','BLG'],
    speedSectionIds: ['tmi-blg'],
  },
  {
    id: 'bnrp-bkx',
    number: 21,
    nameBn: 'বোনারপাড়া জং – ভরতখালী',
    nameEn: 'Bonarpara Jn – Bharatkhali',
    gauge: 'MG',
    totalDistanceKm: 6.93,
    color: '#B45309',
    stationCodes: ['BNRP','BKX'],
    speedSectionIds: ['bnrp-kna'],
  },
  {
    id: 'kna-pbt',
    number: 22,
    nameBn: 'কাউনিয়া – রংপুর – পার্বতীপুর জং',
    nameEn: 'Kaunia – Rangpur – Parbatipur Jn',
    gauge: 'MG',
    totalDistanceKm: 55.22,
    color: '#DC2626',
    stationCodes: ['KNA','MRBG','RNP','SPM','AWGJ','BDG','KVI','PBT'],
    speedSectionIds: ['kna-pbt'],
  },
  {
    id: 'pbt-ble',
    number: 23,
    nameBn: 'পার্বতীপুর – দিনাজপুর – বিরল',
    nameEn: 'Parbatipur – Dinajpur – Biral',
    gauge: 'DG',
    totalDistanceKm: 40.13,
    color: '#2563EB',
    stationCodes: ['PBT','MMQ','CN','KWG','DGP','KCQ','BLE'],
    speedSectionIds: ['pbt-ble'],
  },
  {
    id: 'kcq-pcgh',
    number: 24,
    nameBn: 'কাঞ্চন জং – ঠাকুরগাঁও – পঞ্চগড়',
    nameEn: 'Kanchan Jn – Thakurgaon – Panchagarh',
    gauge: 'DG',
    totalDistanceKm: 98.27,
    color: '#0F766E',
    stationCodes: [
      'KCQ','BJHR','MGU','MLF','STGJ','SLNS','PIX','BFA','SIS',
      'THRD','AKNG','RUH','QST','NYB','PCGH'
    ],
    speedSectionIds: ['kcq-pcgh'],
  },
  {
    id: 'kna-bqx',
    number: 25,
    nameBn: 'কাউনিয়া – তিস্তা – লালমনিরহাট – বুড়িমারী',
    nameEn: 'Kaunia – Teesta – Lalmonirhat – Burimari',
    gauge: 'MG',
    totalDistanceKm: 100.08,
    color: '#CA8A04',
    stationCodes: [
      'KNA','TTA','MHZ','LMH','AMU','NMHT','KKC','TSB','BMS',
      'SBNR','HBA','BKQ','BRX','ALNG','PGM','BQX'
    ],
    speedSectionIds: ['kna-lmh', 'lmh-bqx'],
  },
  {
    id: 'tta-rama',
    number: 26,
    nameBn: 'তিস্তা জং – কুড়িগ্রাম – রমনাবাজার',
    nameEn: 'Teesta Jn – Kurigram – Ramna Bazar',
    gauge: 'MG',
    totalDistanceKm: 47.61,
    color: '#65A30D',
    stationCodes: ['TTA','SYB','RHT','THT','KRM','PCPR','WLI','BALB','RAMA'],
    speedSectionIds: ['tta-krm', 'krm-rama'],
  },
  {
    id: 'mzra-isd-chord',
    number: 27,
    nameBn: 'মাঝগ্রাম – ঈশ্বরদী জং (কর্ড) / ঈশ্বরদী বাইপাস সংযোগ',
    nameEn: 'Majhgram – Ishwardi Jn Chord & Bypass Link',
    gauge: 'DG',
    totalDistanceKm: 6.20,
    color: '#4F46E5',
    stationCodes: ['MZRA','ISD','ISDB'],
    speedSectionIds: ['isd-isdb', 'isdb-joi'],
    noteBn: 'মাঝগ্রাম–ঈশ্বরদী জং কর্ড ৬.২০ কিঃমিঃ ও মাঝগ্রাম–ঈশ্বরদী বাইপাস সরাসরি ২.৪২ কিঃমিঃ',
  },
];

// Explicit track edges with exact WTT-54 distances, double-line sections, chords & bridges
const DOUBLE_LINE_SEGMENTS = new Set<string>([
  'AUP-AZGR','AZGR-ISDB','ISDB-ISD','ISD-PEY','PEY-BYM','BYM-MIP','MIP-PDB',
  'PDB-HS','HS-ADG','ADG-MSG','MSG-MMPR','MMPR-CO','CO-JRP','JRP-DSNJ',
  'STUG-STU',
]);

function isDoubleEdge(a: string, b: string): boolean {
  return DOUBLE_LINE_SEGMENTS.has(`${a}-${b}`) || DOUBLE_LINE_SEGMENTS.has(`${b}-${a}`);
}

const BRIDGE_EDGE_MAP: Record<string, string> = {
  'PDMA-MAW': 'padma',
  'MAW-PDMA': 'padma',
  'SYBD-IBBD': 'jamuna',
  'IBBD-SYBD': 'jamuna',
  'KNA-TTA': 'teesta',
  'TTA-KNA': 'teesta',
  'MDNR-KTKL': 'rupsha',
  'KTKL-MDNR': 'rupsha',
  'PEY-BYM': 'hardinge',
  'BYM-PEY': 'hardinge',
};

// Exact inter-station distances where chainage resets across junctions
const EXPLICIT_DISTANCES: Record<string, number> = {
  'DSNJ-DSN': 1.01,
  'MZRA-ISD': 6.20,
  'MZRA-ISDB': 2.42,
  'ISD-ISDB': 3.78,
  'AUAB-AUA': 1.40,
  'AUAB-CNBJ': 10.82,
  'AUA-NIPR': 7.30,
  'SGN-PMBL': 3.78,
  'RDA-PMBL': 7.33,
  'PMBL-JMDA': 3.53,
  'LHGR-KSNI': 10.28,
  'KSNI-MHSR': 7.93,
  'NGRK-BHGJ': 12.35,
  'KSNI-BYTG': 3.59,
  'KSNI-CHPT': 6.93,
  'PTL-ARGT': 8.40,
  'STU-ADM': 7.25,
  'BNRP-BKX': 6.93,
  'BNRP-BKW': 8.18,
  'TMI-ANBR': 5.00,
  'PBT-KVI': 6.89,
  'PBT-MMQ': 6.80,
  'KCQ-BJHR': 5.57,
  'KNA-TTA': 3.97,
  'TTA-SYB': 6.91,
  'PCJ-KKX': 5.70,
  'GNDR-DA': 3.50,
};

function resolveEdgeSection(a: string, b: string): string {
  const pair = [a, b].sort().join('-');
  if (pair === 'BYM-PEY' || pair === 'ISD-PEY' || pair === 'BYM-MIP' || pair === 'MIP-PDB') return 'pdb-isd';
  if (pair === 'ISD-ISDB' || pair === 'ISD-MZRA') return 'isd-isdb';
  if (pair === 'ISDB-MZRA') return 'isdb-joi';
  if (pair === 'MAW-PDMA' || pair === 'PDMA-SHCR' || pair === 'BHGJ-SHCR' || pair === 'MAW-SRNR' || pair === 'NMTL-SRNR' || pair === 'KRNJ-NMTL' || pair === 'GNDR-KRNJ' || pair === 'DA-GNDR') return 'bhgj-da';
  if (pair === 'IBBD-SYBD') return 'sybd-ibbd';
  if (pair === 'JOI-SMA' || pair === 'SMA-SYBD') return 'joi-sybd';
  if (pair === 'JOI-SJY' || pair === 'SJY-SJYB') return 'joi-sjyb';
  if (pair === 'KNA-TTA' || pair === 'MHZ-TTA' || pair === 'LMH-MHZ') return 'kna-lmh';
  if (pair === 'KTKL-MDNR' || pair === 'ARGT-MDNR' || pair === 'ARGT-PTL' || pair === 'CHTB-KTKL') return 'ptl-moga';
  if (pair === 'DSNJ-DSN') return 'dsnj-dsnb';
  if (pair === 'BHGJ-NGRK' || pair === 'KSNI-MHSR' || pair === 'MHSR-MSDP' || pair === 'MSDP-NGRK') return 'ksni-bhgj';
  if (pair === 'PMBL-SGN' || pair === 'PMBL-RDA' || pair === 'JMDA-PMBL' || pair === 'JMDA-NARL' || pair === 'LHGR-NARL' || pair === 'KSNI-LHGR') return 'sgn-ksni';
  if (pair === 'GL-GLB') return 'glb-gl';
  if (pair === 'GLB-PCJ') return 'pcj-glb';
  // Fallback: match first route containing both
  for (const r of ROUTES) {
    const i1 = r.stationCodes.indexOf(a);
    const i2 = r.stationCodes.indexOf(b);
    if (i1 >= 0 && i2 >= 0 && Math.abs(i1 - i2) === 1) {
      return r.speedSectionIds[0];
    }
  }
  return 'isd-stu';
}

function computeDistance(a: string, b: string): number {
  if (EXPLICIT_DISTANCES[`${a}-${b}`] !== undefined) return EXPLICIT_DISTANCES[`${a}-${b}`];
  if (EXPLICIT_DISTANCES[`${b}-${a}`] !== undefined) return EXPLICIT_DISTANCES[`${b}-${a}`];
  const s1 = STATION_BY_CODE[a];
  const s2 = STATION_BY_CODE[b];
  if (!s1 || !s2) return 5.0;
  return +Math.abs(s2.km - s1.km).toFixed(2);
}

function buildTrackEdges(): TrackEdge[] {
  const seen = new Set<string>();
  const edges: TrackEdge[] = [];

  const pushEdge = (from: string, to: string, trackType?: TrackType, curveOffset?: number) => {
    const key = [from, to].sort().join('--');
    if (seen.has(key)) return;
    seen.add(key);
    const tt: TrackType = trackType || (isDoubleEdge(from, to) ? 'double' : 'single');
    edges.push({
      id: key,
      from,
      to,
      distanceKm: computeDistance(from, to),
      trackType: tt,
      sectionId: resolveEdgeSection(from, to),
      curveOffset,
      bridgeId: BRIDGE_EDGE_MAP[`${from}-${to}`],
    });
  };

  // Explicit required chords, curved branches & direct bypasses first
  pushEdge('MZRA', 'ISD', 'chord', -44);   // Curved chord-like line Majhgram <-> Ishwardi Jn (curves below ISDB)
  pushEdge('MZRA', 'ISDB', 'single');      // Separate direct line Majhgram <-> Ishwardi Bypass
  pushEdge('RDA', 'PMBL', 'single');       // Solid railway line Rupdia <-> Padmabila Jn
  pushEdge('KNA', 'TTA', 'single', 10);    // Gentle arc across Teesta Railway Bridge
  pushEdge('BNRP', 'BKX', 'single', 14);   // Curved branch to Bharatkhali
  pushEdge('KSNI', 'BYTG', 'single', -18); // Curved branch to Bhatiapara Ghat
  pushEdge('AUAB', 'CNBJ', 'single', 12);  // Curved direct link to Chapainawabganj
  pushEdge('AUA', 'CNBJ', 'single', -12);  // Curved link from Amnura Jn to Chapainawabganj
  pushEdge('DSNJ', 'DSN', 'single', -10);  // Gentle curve to Darsana

  // Build sequential edges from routes
  for (const route of ROUTES) {
    if (route.id === 'mzra-isd-chord') continue;
    for (let i = 0; i < route.stationCodes.length - 1; i++) {
      const a = route.stationCodes[i];
      const b = route.stationCodes[i + 1];
      pushEdge(a, b);
    }
  }

  return edges;
}

export const TRACK_EDGES: TrackEdge[] = buildTrackEdges();

export interface PathResult {
  stationCodes: string[];
  edges: TrackEdge[];
  totalDistanceKm: number;
  bridges: RailwayBridge[];
  speedSections: SpeedSection[];
}

export function findShortestPath(fromCode: string, toCode: string): PathResult | null {
  if (!STATION_BY_CODE[fromCode] || !STATION_BY_CODE[toCode]) return null;
  if (fromCode === toCode) {
    return {
      stationCodes: [fromCode],
      edges: [],
      totalDistanceKm: 0,
      bridges: [],
      speedSections: [],
    };
  }

  const adj: Record<string, Array<{ to: string; edge: TrackEdge }>> = {};
  for (const edge of TRACK_EDGES) {
    if (!adj[edge.from]) adj[edge.from] = [];
    if (!adj[edge.to]) adj[edge.to] = [];
    adj[edge.from].push({ to: edge.to, edge });
    adj[edge.to].push({ to: edge.from, edge });
  }

  const dist: Record<string, number> = { [fromCode]: 0 };
  const prev: Record<string, { node: string; edge: TrackEdge } | null> = {};
  const visited = new Set<string>();
  const queue: string[] = [fromCode];

  while (queue.length > 0) {
    queue.sort((a, b) => (dist[a] ?? Infinity) - (dist[b] ?? Infinity));
    const u = queue.shift()!;
    if (visited.has(u)) continue;
    visited.add(u);
    if (u === toCode) break;

    for (const { to: v, edge } of adj[u] || []) {
      if (visited.has(v)) continue;
      const alt = (dist[u] ?? Infinity) + edge.distanceKm;
      if (alt < (dist[v] ?? Infinity)) {
        dist[v] = alt;
        prev[v] = { node: u, edge };
        queue.push(v);
      }
    }
  }

  if (dist[toCode] === undefined) return null;

  const stationCodes: string[] = [];
  const edges: TrackEdge[] = [];
  let curr: string | undefined = toCode;
  while (curr) {
    stationCodes.unshift(curr);
    const p: { node: string; edge: TrackEdge } | null | undefined = prev[curr];
    if (p) {
      edges.unshift(p.edge);
      curr = p.node;
    } else {
      curr = undefined;
    }
  }

  const bridgeIds = new Set<string>();
  const sectionIds = new Set<string>();
  for (const e of edges) {
    if (e.bridgeId) bridgeIds.add(e.bridgeId);
    if (e.sectionId) sectionIds.add(e.sectionId);
  }

  return {
    stationCodes,
    edges,
    totalDistanceKm: +dist[toCode].toFixed(2),
    bridges: RAILWAY_BRIDGES.filter((b) => bridgeIds.has(b.id)),
    speedSections: Array.from(sectionIds)
      .map((id) => SPEED_SECTION_BY_ID[id])
      .filter(Boolean),
  };
}

export function getRoutesForStation(code: string): RailwayRoute[] {
  return ROUTES.filter((r) => r.stationCodes.includes(code));
}

export function getStationDisplayList(): Station[] {
  return Object.values(STATION_BY_CODE);
}
