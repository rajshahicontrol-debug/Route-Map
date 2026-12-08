export interface TrainStoppage {
  trainNo: string;
  trainName: string;
  origin?: string;
  destination?: string;
  arr: string | null;
  dep: string | null;
  direction: string;
  isOperational: boolean;
}

export const STATION_STOPPAGES: Record<string, TrainStoppage[]> = {
  "KLN": [
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "04:10",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "04:40",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "825",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "06:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "53",
      "trainName": "বেতনা কমিউটার",
      "origin": "খুলনা",
      "destination": "বেনাপোল",
      "arr": null,
      "dep": "06:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "06:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "07:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "09:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": null,
      "dep": "09:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": null,
      "dep": "11:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "12:10",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3129",
      "trainName": "বন্ধন এক্সপ্রেস",
      "origin": "কলকাতা",
      "destination": "খুলনা",
      "arr": "12:35",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3130",
      "trainName": "বন্ধন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "কলকাতা",
      "arr": null,
      "dep": "13:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "15:40",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "16:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "16:40",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "18:25",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "54",
      "trainName": "বেতনা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "খুলনা",
      "arr": "19:30",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "20:25",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "21:05",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "21:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "21:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "22:50",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "23:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "826",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "23:45",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "KLNJ": [
    {
      "trainNo": "825",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "06:06",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "53",
      "trainName": "বেতনা কমিউটার",
      "origin": "খুলনা",
      "destination": "বেনাপোল",
      "arr": null,
      "dep": "06:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "06:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "07:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "09:06",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": null,
      "dep": "09:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "11:06",
      "dep": "11:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "3130",
      "trainName": "বন্ধন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "কলকাতা",
      "arr": null,
      "dep": "13:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "16:06",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "21:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "21:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "23:06",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "DT": [
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "03:41",
      "dep": "03:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "53",
      "trainName": "বেতনা কমিউটার",
      "origin": "খুলনা",
      "destination": "বেনাপোল",
      "arr": "06:27",
      "dep": "06:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "09:42",
      "dep": "09:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "11:16",
      "dep": "11:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "15:08",
      "dep": "15:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "15:58",
      "dep": "16:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "54",
      "trainName": "বেতনা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "খুলনা",
      "arr": "18:58",
      "dep": "19:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "20:40",
      "dep": "20:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "21:27",
      "dep": "21:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "21:57",
      "dep": "21:59",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "22:26",
      "dep": "22:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "23:12",
      "dep": "23:25",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "PTL": [
    {
      "trainNo": "96",
      "trainName": "মোংলা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "মোংলা",
      "arr": "11:02",
      "dep": "11:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "11:30",
      "dep": "11:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "11:25",
      "dep": "11:35",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "95",
      "trainName": "মোংলা কমিউটার",
      "origin": "মোংলা",
      "destination": "বেনাপোল",
      "arr": "14:17",
      "dep": "14:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "15:43",
      "dep": "15:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "21:56",
      "dep": "22:15",
      "direction": "ডাউন",
      "isOperational": true
    }
  ],
  "BEZ": [
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "11:38",
      "dep": "11:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "15:34",
      "dep": "15:36",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "20:21",
      "dep": "20:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "21:39",
      "dep": "21:49",
      "direction": "ডাউন",
      "isOperational": true
    }
  ],
  "NAP": [
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "03:13",
      "dep": "03:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "03:40",
      "dep": "03:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "825",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "06:33",
      "dep": "06:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "53",
      "trainName": "বেতনা কমিউটার",
      "origin": "খুলনা",
      "destination": "বেনাপোল",
      "arr": "06:52",
      "dep": "06:54",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "07:18",
      "dep": "07:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "07:48",
      "dep": "07:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "09:33",
      "dep": "09:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "10:08",
      "dep": "10:11",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "96",
      "trainName": "মোংলা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "মোংলা",
      "arr": "10:46",
      "dep": "10:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "11:07",
      "dep": "11:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "11:50",
      "dep": "12:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "14:41",
      "dep": "14:44",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "95",
      "trainName": "মোংলা কমিউটার",
      "origin": "মোংলা",
      "destination": "বেনাপোল",
      "arr": "14:33",
      "dep": "14:46",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "15:19",
      "dep": "15:24",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "16:33",
      "dep": "16:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "17:36",
      "dep": "17:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "54",
      "trainName": "বেতনা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "খুলনা",
      "arr": "18:32",
      "dep": "18:34",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "19:38",
      "dep": "19:41",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "20:08",
      "dep": "20:11",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "21:27",
      "dep": "21:29",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "21:52",
      "dep": "21:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "22:22",
      "dep": "22:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "826",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "22:54",
      "dep": "22:56",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "23:48",
      "dep": "23:50",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "CGT": [
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "12:08",
      "dep": "12:10",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "SGN": [
    {
      "trainNo": "825",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "06:51",
      "dep": "06:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "53",
      "trainName": "বেতনা কমিউটার",
      "origin": "খুলনা",
      "destination": "বেনাপোল",
      "arr": "07:08",
      "dep": "07:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "10:25",
      "dep": "10:32",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "96",
      "trainName": "মোংলা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "মোংলা",
      "arr": "10:30",
      "dep": "10:32",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "12:18",
      "dep": "12:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "95",
      "trainName": "মোংলা কমিউটার",
      "origin": "মোংলা",
      "destination": "বেনাপোল",
      "arr": "15:00",
      "dep": "15:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "15:02",
      "dep": "15:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "54",
      "trainName": "বেতনা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "খুলনা",
      "arr": "18:16",
      "dep": "18:18",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "826",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "22:34",
      "dep": "22:40",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "RDA": [
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "10:41",
      "dep": "10:50",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "12:29",
      "dep": "12:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "14:18",
      "dep": "14:22",
      "direction": "ডাউন",
      "isOperational": true
    }
  ],
  "JS": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "00:18",
      "dep": "00:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "02:41",
      "dep": "02:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "03:07",
      "dep": "03:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "05:35",
      "dep": "06:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "53",
      "trainName": "বেতনা কমিউটার",
      "origin": "খুলনা",
      "destination": "বেনাপোল",
      "arr": "07:26",
      "dep": "07:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "07:48",
      "dep": "07:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "08:19",
      "dep": "08:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "10:04",
      "dep": "10:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "96",
      "trainName": "মোংলা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "মোংলা",
      "arr": "10:11",
      "dep": "10:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "10:35",
      "dep": "10:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "11:04",
      "dep": "11:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "3129",
      "trainName": "বন্ধন এক্সপ্রেস",
      "origin": "কলকাতা",
      "destination": "খুলনা",
      "arr": "11:25",
      "dep": "11:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "12:41",
      "dep": "12:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "828",
      "trainName": "রুপসীবাংলা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "13:15",
      "dep": "13:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "13:20",
      "dep": "13:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "14:04",
      "dep": "14:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3130",
      "trainName": "বন্ধন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "কলকাতা",
      "arr": "14:28",
      "dep": "14:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "14:42",
      "dep": "14:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "95",
      "trainName": "মোংলা কমিউটার",
      "origin": "মোংলা",
      "destination": "বেনাপোল",
      "arr": "15:25",
      "dep": "15:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "827",
      "trainName": "রুপসীবাংলা এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "16:12",
      "dep": "16:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "17:03",
      "dep": "17:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "16:58",
      "dep": "17:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "54",
      "trainName": "বেতনা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "খুলনা",
      "arr": "17:56",
      "dep": "18:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "19:05",
      "dep": "19:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "19:35",
      "dep": "19:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "20:56",
      "dep": "20:59",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "22:23",
      "dep": "22:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "22:53",
      "dep": "22:57",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "JSC": [
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "12:52",
      "dep": "12:54",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "14:30",
      "dep": "14:32",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "MEN": [
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "10:19",
      "dep": "10:30",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "13:00",
      "dep": "13:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "13:50",
      "dep": "14:00",
      "direction": "আপ",
      "isOperational": true
    }
  ],
  "BBZR": [
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "13:12",
      "dep": "13:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "14:00",
      "dep": "14:15",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "MBRG": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "00:54",
      "dep": "00:56",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "02:04",
      "dep": "02:06",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "02:30",
      "dep": "02:32",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "04:58",
      "dep": "05:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "08:18",
      "dep": "08:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "08:50",
      "dep": "08:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "10:05",
      "dep": "10:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "10:49",
      "dep": "10:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "11:42",
      "dep": "11:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "13:30",
      "dep": "13:33",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "13:25",
      "dep": "13:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "13:10",
      "dep": "13:49",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "14:19",
      "dep": "14:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "16:28",
      "dep": "16:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "17:35",
      "dep": "17:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "18:28",
      "dep": "18:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "19:05",
      "dep": "19:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "20:23",
      "dep": "20:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "22:54",
      "dep": "22:56",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "23:24",
      "dep": "23:26",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "SXY": [
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "13:01",
      "dep": "13:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "13:41",
      "dep": "13:43",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "KCPR": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "01:08",
      "dep": "01:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "01:50",
      "dep": "01:52",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "02:16",
      "dep": "02:18",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "04:44",
      "dep": "04:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "08:31",
      "dep": "08:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "09:03",
      "dep": "09:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "09:51",
      "dep": "09:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "11:02",
      "dep": "11:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "11:57",
      "dep": "12:01",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "12:51",
      "dep": "12:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "13:16",
      "dep": "13:18",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "13:51",
      "dep": "13:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "14:33",
      "dep": "14:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "16:14",
      "dep": "16:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "17:49",
      "dep": "17:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "18:14",
      "dep": "18:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "18:51",
      "dep": "18:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "20:08",
      "dep": "20:11",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "23:08",
      "dep": "23:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "23:38",
      "dep": "23:40",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "SDX": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "01:19",
      "dep": "01:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "08:42",
      "dep": "08:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "09:40",
      "dep": "09:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "12:10",
      "dep": "12:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "12:40",
      "dep": "12:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "14:02",
      "dep": "14:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "18:00",
      "dep": "18:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "17:55",
      "dep": "18:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "18:40",
      "dep": "18:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "19:57",
      "dep": "19:59",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "ABC": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "01:31",
      "dep": "01:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "12:29",
      "dep": "12:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "12:24",
      "dep": "12:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "14:13",
      "dep": "14:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "18:29",
      "dep": "18:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "19:46",
      "dep": "19:48",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "ULF": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "01:48",
      "dep": "02:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "09:24",
      "dep": "09:34",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "12:21",
      "dep": "12:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "12:41",
      "dep": "13:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "14:22",
      "dep": "14:24",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "18:11",
      "dep": "18:21",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "19:38",
      "dep": "19:40",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "DSNH": [
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "01:24",
      "dep": "01:26",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "02:11",
      "dep": "02:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "04:16",
      "dep": "04:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "09:02",
      "dep": "09:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "09:20",
      "dep": "09:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "09:41",
      "dep": "09:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "11:28",
      "dep": "11:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "12:11",
      "dep": "12:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "12:50",
      "dep": "12:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "13:12",
      "dep": "13:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "14:31",
      "dep": "14:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "14:59",
      "dep": "15:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "15:45",
      "dep": "15:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "17:34",
      "dep": "17:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "18:02",
      "dep": "18:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "18:21",
      "dep": "18:24",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "19:27",
      "dep": "19:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "23:35",
      "dep": "23:38",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "DSN": [
    {
      "trainNo": "3108",
      "trainName": "মৈত্রী এক্সপ্রেস",
      "origin": "কলকাতা",
      "destination": "ঢাকা ক্যান্টঃ",
      "arr": "10:10",
      "dep": "10:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "3107",
      "trainName": "মৈত্রী এক্সপ্রেস",
      "origin": "ঢাকা ক্যান্টঃ",
      "destination": "কলকাতা",
      "arr": "13:00",
      "dep": "14:00",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "JRP": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "02:24",
      "dep": "02:26",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "11:58",
      "dep": "12:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর",
      "arr": "13:25",
      "dep": "13:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "14:43",
      "dep": "14:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "17:49",
      "dep": "17:51",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "19:14",
      "dep": "19:16",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "CO": [
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "23:57",
      "dep": "00:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "00:21",
      "dep": "00:24",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "01:00",
      "dep": "01:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "01:24",
      "dep": "01:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "02:38",
      "dep": "02:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "03:52",
      "dep": "03:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "08:56",
      "dep": "08:59",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "09:24",
      "dep": "09:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "10:03",
      "dep": "10:06",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "11:44",
      "dep": "11:47",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "11:50",
      "dep": "11:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "12:27",
      "dep": "12:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর",
      "arr": "13:39",
      "dep": "13:43",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "14:56",
      "dep": "14:59",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "15:20",
      "dep": "15:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "15:25",
      "dep": "15:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "17:11",
      "dep": "17:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "17:34",
      "dep": "17:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "18:43",
      "dep": "18:46",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "18:59",
      "dep": "19:02",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "MSG": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "02:52",
      "dep": "02:54",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "11:27",
      "dep": "11:29",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর",
      "arr": "13:54",
      "dep": "13:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "15:14",
      "dep": "15:16",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "17:22",
      "dep": "17:24",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "18:46",
      "dep": "18:48",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "ADG": [
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "00:16",
      "dep": "00:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "00:40",
      "dep": "00:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "00:40",
      "dep": "00:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "01:05",
      "dep": "01:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "03:02",
      "dep": "03:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "08:38",
      "dep": "08:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "09:42",
      "dep": "09:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "10:21",
      "dep": "10:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "11:17",
      "dep": "11:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "12:09",
      "dep": "12:11",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "12:09",
      "dep": "12:11",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর",
      "arr": "14:06",
      "dep": "14:09",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "15:02",
      "dep": "15:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "15:24",
      "dep": "15:26",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "16:53",
      "dep": "16:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "17:12",
      "dep": "17:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "18:36",
      "dep": "18:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "19:02",
      "dep": "19:04",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "HS": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "03:15",
      "dep": "03:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "11:06",
      "dep": "11:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর",
      "arr": "14:19",
      "dep": "14:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "15:36",
      "dep": "15:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "17:00",
      "dep": "17:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "18:24",
      "dep": "18:26",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "PDB": [
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "00:21",
      "dep": "00:24",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "00:34",
      "dep": "00:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "00:46",
      "dep": "00:49",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "00:58",
      "dep": "01:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "03:20",
      "dep": "03:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "03:26",
      "dep": "03:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "08:19",
      "dep": "08:22",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "08:50",
      "dep": "09:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "10:00",
      "dep": "10:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "10:39",
      "dep": "10:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "10:54",
      "dep": "10:57",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "10:30",
      "dep": "11:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "11:15",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "11:50",
      "dep": "11:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": null,
      "dep": "12:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "12:27",
      "dep": "12:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর",
      "arr": "14:30",
      "dep": "14:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "14:44",
      "dep": "14:47",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "15:47",
      "dep": "15:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "15:57",
      "dep": "16:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "16:34",
      "dep": "16:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "16:48",
      "dep": "16:51",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "17:20",
      "dep": "17:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "18:10",
      "dep": "18:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "19:15",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "19:20",
      "dep": "19:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": null,
      "dep": "20:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "19:45",
      "dep": "20:10",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "MIP": [
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "08:07",
      "dep": "08:09",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "08:37",
      "dep": "08:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "10:13",
      "dep": "10:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "10:41",
      "dep": "10:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "12:40",
      "dep": "12:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর",
      "arr": "14:45",
      "dep": "14:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "16:03",
      "dep": "16:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "16:22",
      "dep": "16:24",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "17:58",
      "dep": "18:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "19:33",
      "dep": "19:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "20:20",
      "dep": "20:22",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "BYM": [
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "00:00",
      "dep": "00:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "00:25",
      "dep": "00:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "00:54",
      "dep": "00:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "07:54",
      "dep": "07:57",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "08:24",
      "dep": "08:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "10:25",
      "dep": "10:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "10:28",
      "dep": "10:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "10:59",
      "dep": "11:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "11:17",
      "dep": "11:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "12:52",
      "dep": "12:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "14:24",
      "dep": "14:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর",
      "arr": "14:57",
      "dep": "15:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "16:09",
      "dep": "16:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "16:16",
      "dep": "16:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "17:00",
      "dep": "17:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "17:44",
      "dep": "17:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "19:45",
      "dep": "19:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "20:32",
      "dep": "20:35",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "PEY": [
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "07:40",
      "dep": "07:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "08:10",
      "dep": "08:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "10:15",
      "dep": "10:17",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "10:39",
      "dep": "10:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "11:14",
      "dep": "11:16",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "14:10",
      "dep": "14:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর",
      "arr": "15:12",
      "dep": "15:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "15:55",
      "dep": "15:57",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "16:33",
      "dep": "16:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "17:30",
      "dep": "17:32",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "19:59",
      "dep": "20:01",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "20:47",
      "dep": "20:49",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "ISD": [
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "23:45",
      "dep": "00:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "01:20",
      "dep": "01:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "05:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "111",
      "trainName": "ঈশ্বরদী-পাবনা শাটল-১",
      "origin": "ঈশ্বরদী জং",
      "destination": "পাবনা",
      "arr": null,
      "dep": "06:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": null,
      "dep": "07:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "07:10",
      "dep": "07:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "07:40",
      "dep": "08:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "09:45",
      "dep": "10:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "10:50",
      "dep": "11:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "11:25",
      "dep": "11:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "3107",
      "trainName": "মৈত্রী এক্সপ্রেস",
      "origin": "ঢাকা ক্যান্টঃ",
      "destination": "কলকাতা",
      "arr": "11:25",
      "dep": "11:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "11:40",
      "dep": "12:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "3108",
      "trainName": "মৈত্রী এক্সপ্রেস",
      "origin": "কলকাতা",
      "destination": "ঢাকা ক্যান্টঃ",
      "arr": "11:55",
      "dep": "12:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "12:40",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "13:15",
      "dep": "13:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "13:40",
      "dep": "14:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর",
      "arr": "15:25",
      "dep": "15:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "15:30",
      "dep": "15:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "16:30",
      "dep": "16:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "16:45",
      "dep": "17:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "17:00",
      "dep": "17:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "18:00",
      "dep": "18:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "20:10",
      "dep": "20:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": "20:40",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "21:05",
      "dep": "21:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "112",
      "trainName": "পাবনা-ঈশ্বরদী শাটল-২",
      "origin": "পাবনা",
      "destination": "ঈশ্বরদী জং",
      "arr": "23:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "23:20",
      "dep": "23:40",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "MMPR": [
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "11:35",
      "dep": "11:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "15:06",
      "dep": "15:08",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "AZGR": [
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "02:07",
      "dep": "02:09",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "06:51",
      "dep": "06:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "07:13",
      "dep": "07:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "09:12",
      "dep": "09:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "09:30",
      "dep": "09:32",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "11:22",
      "dep": "11:24",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "12:15",
      "dep": "12:17",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "14:48",
      "dep": "14:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "15:16",
      "dep": "15:18",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "15:58",
      "dep": "16:01",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "16:43",
      "dep": "16:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "17:17",
      "dep": "17:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "18:19",
      "dep": "18:21",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "18:32",
      "dep": "18:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": "20:13",
      "dep": "20:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "20:43",
      "dep": "20:45",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "NTE": [
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "00:15",
      "dep": "00:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "00:10",
      "dep": "00:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "00:49",
      "dep": "00:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "01:25",
      "dep": "01:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3131",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "ঢাকা ক্যান্টঃ",
      "destination": "নিউ জলপাইগুড়ি",
      "arr": "01:20",
      "dep": "01:30",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "02:05",
      "dep": "02:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "02:41",
      "dep": "02:44",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "02:35",
      "dep": "02:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "03:27",
      "dep": "03:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "04:01",
      "dep": "04:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "07:47",
      "dep": "07:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "07:35",
      "dep": "07:52",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "09:32",
      "dep": "09:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "10:01",
      "dep": "10:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "10:57",
      "dep": "11:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": "12:19",
      "dep": "12:22",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "12:13",
      "dep": "12:24",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "13:02",
      "dep": "13:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "12:55",
      "dep": "13:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "13:43",
      "dep": "13:46",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "13:38",
      "dep": "13:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "14:18",
      "dep": "14:21",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "14:53",
      "dep": "14:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "14:42",
      "dep": "15:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "15:35",
      "dep": "15:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "15:48",
      "dep": "15:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "16:17",
      "dep": "16:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "16:48",
      "dep": "16:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "794",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "17:36",
      "dep": "17:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "19:50",
      "dep": "19:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "21:27",
      "dep": "21:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "22:17",
      "dep": "22:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "22:40",
      "dep": "22:43",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "MGA": [
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "00:31",
      "dep": "00:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "01:00",
      "dep": "01:10",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "02:22",
      "dep": "02:33",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "03:43",
      "dep": "03:53",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "07:07",
      "dep": "07:09",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "08:05",
      "dep": "08:07",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": "12:02",
      "dep": "12:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "12:37",
      "dep": "12:47",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "13:19",
      "dep": "13:30",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "14:00",
      "dep": "14:10",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "14:46",
      "dep": "14:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "15:18",
      "dep": "15:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "15:13",
      "dep": "15:23",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "15:53",
      "dep": "15:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "17:18",
      "dep": "17:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "19:33",
      "dep": "19:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "22:46",
      "dep": "22:48",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "AHG": [
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "01:13",
      "dep": "01:16",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "06:47",
      "dep": "06:52",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "08:16",
      "dep": "08:19",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "09:07",
      "dep": "09:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "11:20",
      "dep": "11:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "12:28",
      "dep": "12:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "12:57",
      "dep": "13:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "13:14",
      "dep": "13:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "14:29",
      "dep": "14:32",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "15:07",
      "dep": "15:09",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "16:10",
      "dep": "16:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "16:41",
      "dep": "16:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "17:43",
      "dep": "17:46",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "19:22",
      "dep": "19:24",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "22:57",
      "dep": "22:59",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "23:47",
      "dep": "23:49",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "RGR": [
    {
      "trainNo": "3131",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "ঢাকা ক্যান্টঃ",
      "destination": "নিউ জলপাইগুড়ি",
      "arr": "02:03",
      "dep": "02:14",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "03:15",
      "dep": "03:25",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "06:24",
      "dep": "06:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "11:37",
      "dep": "11:47",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "12:25",
      "dep": "12:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "16:33",
      "dep": "16:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "16:59",
      "dep": "17:09",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "18:06",
      "dep": "18:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "22:03",
      "dep": "22:14",
      "direction": "আপ",
      "isOperational": true
    }
  ],
  "STU": [
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "00:10",
      "dep": "00:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "01:05",
      "dep": "01:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "01:45",
      "dep": "02:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "01:55",
      "dep": "02:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "03:00",
      "dep": "03:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "03:05",
      "dep": "03:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "03:35",
      "dep": "03:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "04:25",
      "dep": "04:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "06:00",
      "dep": "06:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": null,
      "dep": "06:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "08:40",
      "dep": "08:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "08:45",
      "dep": "08:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "09:15",
      "dep": "09:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": null,
      "dep": "09:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "10:20",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": null,
      "dep": "11:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": "11:20",
      "dep": "11:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "12:00",
      "dep": "12:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "12:00",
      "dep": "12:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "11:45",
      "dep": "12:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "12:15",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "12:35",
      "dep": "12:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": null,
      "dep": "12:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "13:25",
      "dep": "13:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "13:30",
      "dep": "13:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "14:15",
      "dep": "14:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "14:40",
      "dep": "14:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "14:45",
      "dep": "14:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "16:00",
      "dep": "16:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "16:15",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "794",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "16:50",
      "dep": "16:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "16:50",
      "dep": "17:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "17:20",
      "dep": "17:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "18:20",
      "dep": "18:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": null,
      "dep": "18:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "18:55",
      "dep": "19:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "20:30",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "21:55",
      "dep": "22:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "22:30",
      "dep": "22:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "22:40",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "23:21",
      "dep": "23:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "23:20",
      "dep": "23:25",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "HLHT": [
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "06:17",
      "dep": "06:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "16:40",
      "dep": "16:42",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "SHGA": [
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "06:35",
      "dep": "06:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "12:40",
      "dep": "13:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "13:46",
      "dep": "13:56",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "16:23",
      "dep": "16:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "17:56",
      "dep": "17:58",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "ATI": [
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "00:38",
      "dep": "00:48",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "13:00",
      "dep": "13:10",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "13:25",
      "dep": "14:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3132",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "নিউ জলপাইগুড়ি",
      "destination": "ঢাকা ক্যান্টঃ",
      "arr": "17:45",
      "dep": "17:55",
      "direction": "ডাউন",
      "isOperational": true
    }
  ],
  "BKTA": [
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "07:00",
      "dep": "07:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "14:39",
      "dep": "14:41",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "16:00",
      "dep": "16:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "17:33",
      "dep": "17:35",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "NGQ": [
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "07:15",
      "dep": "07:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "14:54",
      "dep": "14:56",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "15:41",
      "dep": "15:46",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "17:08",
      "dep": "17:11",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "VVP": [
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "07:26",
      "dep": "07:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "15:18",
      "dep": "15:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "15:01",
      "dep": "15:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "17:00",
      "dep": "17:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "22:28",
      "dep": "22:38",
      "direction": "আপ",
      "isOperational": true
    }
  ],
  "YSP": [
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "08:00",
      "dep": "08:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "14:15",
      "dep": "14:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "16:01",
      "dep": "16:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "16:38",
      "dep": "16:40",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "MI": [
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "00:33",
      "dep": "00:43",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "08:10",
      "dep": "08:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "13:15",
      "dep": "13:25",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "13:55",
      "dep": "14:06",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "14:31",
      "dep": "14:41",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "16:24",
      "dep": "16:26",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "16:19",
      "dep": "16:29",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "AUP": [
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "00:05",
      "dep": "00:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "02:48",
      "dep": "02:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": "06:40",
      "dep": "06:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "07:00",
      "dep": "07:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "07:24",
      "dep": "07:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "08:20",
      "dep": "08:22",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "08:20",
      "dep": "08:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "09:20",
      "dep": "09:22",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "09:24",
      "dep": "09:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "09:55",
      "dep": "10:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "10:33",
      "dep": "10:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "12:03",
      "dep": "12:06",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "13:15",
      "dep": "13:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "15:40",
      "dep": "16:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "16:10",
      "dep": "16:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "15:55",
      "dep": "16:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "16:33",
      "dep": "16:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "16:45",
      "dep": "16:47",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "17:28",
      "dep": "17:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "18:09",
      "dep": "18:11",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "18:42",
      "dep": "18:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "19:06",
      "dep": "19:09",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": "20:02",
      "dep": "20:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "20:10",
      "dep": "20:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "20:53",
      "dep": "20:56",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "21:40",
      "dep": "22:00",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "ISDB": [
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "00:22",
      "dep": "00:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "02:30",
      "dep": "02:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "08:37",
      "dep": "08:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "09:00",
      "dep": "09:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "10:12",
      "dep": "10:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "10:34",
      "dep": "10:36",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "12:25",
      "dep": "12:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "12:30",
      "dep": "12:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "14:09",
      "dep": "14:11",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "14:26",
      "dep": "14:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "17:01",
      "dep": "17:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "18:30",
      "dep": "18:32",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "18:48",
      "dep": "18:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "20:55",
      "dep": "20:57",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "ACP": [
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "01:35",
      "dep": "01:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "01:30",
      "dep": "01:40",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "02:20",
      "dep": "02:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "03:30",
      "dep": "03:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "05:24",
      "dep": "05:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "08:15",
      "dep": "08:17",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "09:10",
      "dep": "09:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "10:49",
      "dep": "11:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "11:39",
      "dep": "11:41",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "12:09",
      "dep": "12:11",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "12:38",
      "dep": "12:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "13:50",
      "dep": "13:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "14:12",
      "dep": "14:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "16:25",
      "dep": "16:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "17:50",
      "dep": "17:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর জং",
      "arr": "17:39",
      "dep": "18:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "18:33",
      "dep": "18:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "19:08",
      "dep": "19:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "21:31",
      "dep": "21:33",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "23:00",
      "dep": "23:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "22:55",
      "dep": "23:05",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "23:45",
      "dep": "23:47",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "JY": [
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "00:02",
      "dep": "00:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "01:18",
      "dep": "01:21",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "01:55",
      "dep": "01:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "02:37",
      "dep": "02:39",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "03:46",
      "dep": "03:49",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "05:01",
      "dep": "05:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "04:55",
      "dep": "05:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "07:58",
      "dep": "08:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "08:32",
      "dep": "08:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "09:30",
      "dep": "09:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "10:25",
      "dep": "10:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": "10:42",
      "dep": "10:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "11:22",
      "dep": "11:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "11:53",
      "dep": "11:56",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "12:54",
      "dep": "12:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "13:43",
      "dep": "13:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "14:05",
      "dep": "14:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "794",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "16:13",
      "dep": "16:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "16:50",
      "dep": "17:01",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "18:12",
      "dep": "18:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "18:07",
      "dep": "18:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর জং",
      "arr": "18:37",
      "dep": "18:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "19:30",
      "dep": "19:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "20:14",
      "dep": "21:17",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "22:43",
      "dep": "22:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "23:19",
      "dep": "23:22",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "PIB": [
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "00:15",
      "dep": "00:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "01:05",
      "dep": "01:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "02:50",
      "dep": "02:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "04:41",
      "dep": "04:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "07:45",
      "dep": "07:47",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "09:44",
      "dep": "09:46",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "10:11",
      "dep": "10:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "11:40",
      "dep": "11:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "13:30",
      "dep": "13:32",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "17:12",
      "dep": "17:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "17:59",
      "dep": "18:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "18:28",
      "dep": "18:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর জং",
      "arr": "18:53",
      "dep": "18:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "19:46",
      "dep": "19:48",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "BARP": [
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "00:42",
      "dep": "00:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "00:37",
      "dep": "00:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "03:12",
      "dep": "03:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "04:17",
      "dep": "04:19",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "04:05",
      "dep": "04:21",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "07:17",
      "dep": "07:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "08:01",
      "dep": "08:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "09:33",
      "dep": "09:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "10:10",
      "dep": "10:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "10:50",
      "dep": "10:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "11:17",
      "dep": "11:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "12:52",
      "dep": "12:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "13:25",
      "dep": "13:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "14:36",
      "dep": "14:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "17:34",
      "dep": "17:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "17:27",
      "dep": "17:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "18:50",
      "dep": "18:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর জং",
      "arr": "19:16",
      "dep": "19:19",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "20:09",
      "dep": "20:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "20:42",
      "dep": "20:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "22:11",
      "dep": "22:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "23:51",
      "dep": "23:53",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "PLB": [
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "00:04",
      "dep": "00:06",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "00:28",
      "dep": "00:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "00:58",
      "dep": "01:01",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "03:25",
      "dep": "03:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "03:51",
      "dep": "03:54",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3131",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "ঢাকা ক্যান্টঃ",
      "destination": "নিউ জলপাইগুড়ি",
      "arr": "03:46",
      "dep": "03:56",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "04:30",
      "dep": "04:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "07:03",
      "dep": "07:06",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "07:48",
      "dep": "07:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "09:17",
      "dep": "09:22",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "10:36",
      "dep": "10:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "10:31",
      "dep": "10:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "11:03",
      "dep": "11:06",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "12:38",
      "dep": "12:41",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "13:39",
      "dep": "13:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "14:49",
      "dep": "14:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "17:13",
      "dep": "17:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "17:48",
      "dep": "17:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "19:04",
      "dep": "19:07",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর জং",
      "arr": "19:30",
      "dep": "19:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "20:28",
      "dep": "20:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "20:23",
      "dep": "20:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "21:58",
      "dep": "22:00",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BBP": [
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "00:15",
      "dep": "00:25",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "03:30",
      "dep": "03:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "09:05",
      "dep": "09:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "10:51",
      "dep": "11:01",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর জং",
      "arr": "19:43",
      "dep": "19:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "20:43",
      "dep": "20:53",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "PBT": [
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "23:50",
      "dep": "00:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "00:40",
      "dep": "01:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "01:30",
      "dep": "01:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "03:00",
      "dep": "03:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "03:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "03:50",
      "dep": "04:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "3131",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "ঢাকা ক্যান্টঃ",
      "destination": "নিউ জলপাইগুড়ি",
      "arr": "04:15",
      "dep": "04:25",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "04:50",
      "dep": "05:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "64",
      "trainName": "লালমনি কমিউটার-২",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": null,
      "dep": "06:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "06:05",
      "dep": "06:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "06:25",
      "dep": "06:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": null,
      "dep": "07:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "07:20",
      "dep": "07:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": null,
      "dep": "07:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "28",
      "trainName": "ঘাঘট মেইল",
      "origin": "চিলাহাটি",
      "destination": "পার্বতীপুর",
      "arr": "08:35",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": null,
      "dep": "08:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "08:45",
      "dep": "09:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "09:15",
      "dep": "09:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": "09:25",
      "dep": "09:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "09:55",
      "dep": "10:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "10:25",
      "dep": "10:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "461",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "11:20",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "11:10",
      "dep": "11:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "11:50",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "12:00",
      "dep": "12:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": "12:25",
      "dep": "12:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "14:00",
      "dep": "14:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": null,
      "dep": "15:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "15:10",
      "dep": "15:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "794",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "15:00",
      "dep": "15:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3132",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "নিউ জলপাইগুড়ি",
      "destination": "ঢাকা ক্যান্টঃ",
      "arr": "15:45",
      "dep": "16:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "63",
      "trainName": "লালমনি কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "16:20",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "16:35",
      "dep": "16:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "16:55",
      "dep": "17:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "462",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": null,
      "dep": "18:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "18:15",
      "dep": "18:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "19:15",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "19:25",
      "dep": "19:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর জং",
      "arr": "20:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "19:50",
      "dep": "20:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": "20:40",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "21:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "21:20",
      "dep": "21:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "27",
      "trainName": "ঘাঘট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "23:00",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "HL": [
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "07:33",
      "dep": "07:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "09:56",
      "dep": "09:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "09:51",
      "dep": "10:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "13:08",
      "dep": "13:20",
      "direction": "ডাউন",
      "isOperational": true
    }
  ],
  "JMJ": [
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "05:13",
      "dep": "05:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "09:20",
      "dep": "09:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "10:38",
      "dep": "10:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "13:54",
      "dep": "14:04",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "18:23",
      "dep": "18:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর জং",
      "arr": "18:15",
      "dep": "18:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "19:19",
      "dep": "19:21",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "JFR": [
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "05:35",
      "dep": "05:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "11:22",
      "dep": "11:24",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর জং",
      "arr": "17:29",
      "dep": "17:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "18:58",
      "dep": "19:00",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "TLP": [
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "05:45",
      "dep": "05:47",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "08:56",
      "dep": "09:06",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "24",
      "trainName": "রকেট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "খুলনা",
      "arr": "11:32",
      "dep": "11:34",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "12:16",
      "dep": "12:27",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর জং",
      "arr": "17:11",
      "dep": "17:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "23",
      "trainName": "রকেট মেইল",
      "origin": "খুলনা",
      "destination": "পার্বতীপুর জং",
      "arr": "18:41",
      "dep": "18:51",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "SDP": [
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "01:17",
      "dep": "01:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "05:17",
      "dep": "05:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "06:04",
      "dep": "06:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "06:59",
      "dep": "07:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "28",
      "trainName": "ঘাঘট মেইল",
      "origin": "চিলাহাটি",
      "destination": "পার্বতীপুর",
      "arr": "08:12",
      "dep": "08:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "09:30",
      "dep": "09:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "11:47",
      "dep": "11:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "14:27",
      "dep": "14:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "15:37",
      "dep": "15:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "16:15",
      "dep": "16:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "19:29",
      "dep": "19:34",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "20:11",
      "dep": "20:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "20:59",
      "dep": "21:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "27",
      "trainName": "ঘাঘট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "চিলাহাটি",
      "arr": "23:17",
      "dep": "23:22",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "NPA": [
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "01:41",
      "dep": "01:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "05:41",
      "dep": "05:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "05:36",
      "dep": "05:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "06:37",
      "dep": "06:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "28",
      "trainName": "ঘাঘট মেইল",
      "origin": "চিলাহাটি",
      "destination": "পার্বতীপুর",
      "arr": "07:36",
      "dep": "07:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "09:07",
      "dep": "09:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "12:11",
      "dep": "12:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "14:50",
      "dep": "15:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "15:41",
      "dep": "15:44",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "16:05",
      "dep": "16:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "19:07",
      "dep": "19:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "20:37",
      "dep": "20:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "20:33",
      "dep": "20:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "27",
      "trainName": "ঘাঘট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "চিলাহাটি",
      "arr": "23:41",
      "dep": "23:45",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "DOM": [
    {
      "trainNo": "27",
      "trainName": "ঘাঘট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "চিলাহাটি",
      "arr": "00:02",
      "dep": "00:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "02:00",
      "dep": "02:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "05:18",
      "dep": "05:21",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3131",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "ঢাকা ক্যান্টঃ",
      "destination": "চিলাহাটি",
      "arr": "05:13",
      "dep": "05:23",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "06:18",
      "dep": "06:21",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "06:01",
      "dep": "06:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "28",
      "trainName": "ঘাঘট মেইল",
      "origin": "চিলাহাটি",
      "destination": "পার্বতীপুর",
      "arr": "07:12",
      "dep": "07:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "08:48",
      "dep": "08:51",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "12:30",
      "dep": "12:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "15:21",
      "dep": "15:24",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "15:16",
      "dep": "15:26",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "16:24",
      "dep": "16:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": "18:48",
      "dep": "18:51",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "20:18",
      "dep": "20:21",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "20:58",
      "dep": "21:01",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "CLH": [
    {
      "trainNo": "27",
      "trainName": "ঘাঘট মেইল",
      "origin": "পার্বতীপুর",
      "destination": "চিলাহাটি",
      "arr": "00:40",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "02:45",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "05:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "06:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3131",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "ঢাকা ক্যান্টঃ",
      "destination": "চিলাহাটি",
      "arr": "05:45",
      "dep": "06:15",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "747",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "06:45",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "28",
      "trainName": "ঘাঘট মেইল",
      "origin": "চিলাহাটি",
      "destination": "পার্বতীপুর",
      "arr": null,
      "dep": "06:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "728",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": null,
      "dep": "08:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "13:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "3132",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "নিউ জলপাইগুড়ি",
      "destination": "ঢাকা ক্যান্টঃ",
      "arr": "13:55",
      "dep": "14:25",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "15:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "16:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "727",
      "trainName": "রূপসা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "চিলাহাটি",
      "arr": "17:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "748",
      "trainName": "সীমান্ত এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "খুলনা",
      "arr": null,
      "dep": "18:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "20:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": "21:30",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "MRJN": [
    {
      "trainNo": "28",
      "trainName": "ঘাঘট মেইল",
      "origin": "চিলাহাটি",
      "destination": "পার্বতীপুর",
      "arr": "07:00",
      "dep": "07:02",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "TRBI": [
    {
      "trainNo": "28",
      "trainName": "ঘাঘট মেইল",
      "origin": "চিলাহাটি",
      "destination": "পার্বতীপুর",
      "arr": "07:25",
      "dep": "07:27",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "NPC": [
    {
      "trainNo": "28",
      "trainName": "ঘাঘট মেইল",
      "origin": "চিলাহাটি",
      "destination": "পার্বতীপুর",
      "arr": "07:44",
      "dep": "07:46",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "DWN": [
    {
      "trainNo": "28",
      "trainName": "ঘাঘট মেইল",
      "origin": "চিলাহাটি",
      "destination": "পার্বতীপুর",
      "arr": "07:53",
      "dep": "07:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "15:53",
      "dep": "16:03",
      "direction": "ডাউন",
      "isOperational": true
    }
  ],
  "KHRN": [
    {
      "trainNo": "28",
      "trainName": "ঘাঘট মেইল",
      "origin": "চিলাহাটি",
      "destination": "পার্বতীপুর",
      "arr": "08:01",
      "dep": "08:03",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BFC": [
    {
      "trainNo": "28",
      "trainName": "ঘাঘট মেইল",
      "origin": "চিলাহাটি",
      "destination": "পার্বতীপুর",
      "arr": "08:24",
      "dep": "08:26",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3132",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "নিউ জলপাইগুড়ি",
      "destination": "ঢাকা ক্যান্টঃ",
      "arr": "15:21",
      "dep": "15:35",
      "direction": "ডাউন",
      "isOperational": true
    }
  ],
  "LMX": [
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "07:52",
      "dep": "07:54",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "08:47",
      "dep": "08:49",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "09:10",
      "dep": "09:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "11:53",
      "dep": "11:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "12:59",
      "dep": "13:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "17:38",
      "dep": "17:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "18:51",
      "dep": "18:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": "19:52",
      "dep": "19:54",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "ARZ": [
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "08:01",
      "dep": "08:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "09:01",
      "dep": "09:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "08:56",
      "dep": "09:06",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "09:38",
      "dep": "09:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "10:47",
      "dep": "10:49",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "11:34",
      "dep": "11:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "12:50",
      "dep": "12:52",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "16:27",
      "dep": "16:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "17:55",
      "dep": "17:57",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "17:47",
      "dep": "18:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "19:00",
      "dep": "19:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": "19:43",
      "dep": "19:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "23:51",
      "dep": "23:53",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "NDGC": [
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "08:48",
      "dep": "08:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "09:16",
      "dep": "09:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "11:22",
      "dep": "11:24",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "12:30",
      "dep": "12:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "18:10",
      "dep": "18:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "19:12",
      "dep": "19:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "19:29",
      "dep": "19:40",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "21:17",
      "dep": "21:28",
      "direction": "আপ",
      "isOperational": true
    }
  ],
  "SDRD": [
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "03:16",
      "dep": "03:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "08:35",
      "dep": "08:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "08:30",
      "dep": "08:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "09:26",
      "dep": "09:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "09:56",
      "dep": "09:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "11:04",
      "dep": "11:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "12:19",
      "dep": "12:21",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "16:17",
      "dep": "16:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "17:37",
      "dep": "17:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "18:20",
      "dep": "18:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "19:22",
      "dep": "19:24",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": "19:17",
      "dep": "19:27",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "HRY": [
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "08:19",
      "dep": "08:21",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "09:38",
      "dep": "09:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "10:44",
      "dep": "10:54",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "11:59",
      "dep": "12:09",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "791",
      "trainName": "বনলতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "17:25",
      "dep": "17:35",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "18:32",
      "dep": "18:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "19:34",
      "dep": "19:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "21:03",
      "dep": "21:14",
      "direction": "আপ",
      "isOperational": true
    }
  ],
  "RJHT": [
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": null,
      "dep": "06:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "06:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "06:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "07:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "08:11",
      "dep": "08:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "09:46",
      "dep": "09:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "10:36",
      "dep": "10:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": "11:51",
      "dep": "11:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": null,
      "dep": "14:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "15:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": null,
      "dep": "15:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "16:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": null,
      "dep": "17:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "18:40",
      "dep": "18:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "19:42",
      "dep": "19:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": null,
      "dep": "21:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "23:25",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "RJHI": [
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "04:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "762",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": null,
      "dep": "06:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "125",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": null,
      "dep": "06:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "733",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "06:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "06:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "792",
      "trainName": "বনলতা এক্সপ্রেস",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঢাকা",
      "arr": "06:50",
      "dep": "07:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "07:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "07:55",
      "dep": "08:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "09:00",
      "dep": "09:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "32",
      "trainName": "উত্তরা মেইল",
      "origin": "পার্বতীপুর",
      "destination": "রাজশাহী",
      "arr": "10:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "10:25",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "10:00",
      "dep": "10:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "109",
      "trainName": "চাঁপাইনবাবগঞ্জ সাটল-১",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": null,
      "dep": "10:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "732",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "11:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "11:40",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "31",
      "trainName": "উত্তরা মেইল",
      "origin": "রাজশাহী",
      "destination": "পার্বতীপুর",
      "arr": null,
      "dep": "11:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "128",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": "12:00",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "715",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "12:20",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "127",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": null,
      "dep": "13:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "13:15",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "78",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "14:00",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "716",
      "trainName": "কপোতাক্ষ এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "খুলনা",
      "arr": null,
      "dep": "14:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "77",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": null,
      "dep": "15:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "731",
      "trainName": "বরেন্দ্র এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "15:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": null,
      "dep": "15:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "110",
      "trainName": "চাঁপাইনবাবগঞ্জ সাটল-২",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": "15:40",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "16:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "17:15",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": null,
      "dep": "17:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "791",
      "trainName": "বনলতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "17:45",
      "dep": "18:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": "18:40",
      "dep": "19:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "18:55",
      "dep": "19:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "19:55",
      "dep": "20:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "20:20",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": null,
      "dep": "21:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "734",
      "trainName": "তিতুমীর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "রাজশাহী",
      "arr": "21:30",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "126",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "21:50",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "761",
      "trainName": "সাগরদাড়ী এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "রাজশাহী",
      "arr": "22:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "22:30",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "23:20",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "RJHC": [
    {
      "trainNo": "125",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": null,
      "dep": "06:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "07:44",
      "dep": "07:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "09:20",
      "dep": "09:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "09:46",
      "dep": "09:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "109",
      "trainName": "চাঁপাইনবাবগঞ্জ সাটল-১",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": null,
      "dep": "10:43",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "128",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": "11:40",
      "dep": "11:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "127",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "13:10",
      "dep": "13:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "78",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "13:44",
      "dep": "13:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "77",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": null,
      "dep": "15:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "19:25",
      "dep": "19:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "20:15",
      "dep": "20:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "126",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "21:35",
      "dep": "21:37",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "STY": [
    {
      "trainNo": "125",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "06:31",
      "dep": "06:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "07:34",
      "dep": "07:36",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "09:35",
      "dep": "09:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "09:30",
      "dep": "09:40",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "128",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": "11:28",
      "dep": "11:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "127",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "13:25",
      "dep": "13:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "110",
      "trainName": "চাঁপাইনবাবগঞ্জ সাটল-২",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": "15:11",
      "dep": "15:21",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": "18:16",
      "dep": "18:25",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "19:35",
      "dep": "19:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "20:25",
      "dep": "20:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "126",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "21:23",
      "dep": "21:25",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "CBNR": [
    {
      "trainNo": "125",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "06:51",
      "dep": "06:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "07:24",
      "dep": "07:26",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "09:23",
      "dep": "09:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "128",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": "11:16",
      "dep": "10:18",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "127",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "13:51",
      "dep": "13:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "19:46",
      "dep": "19:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "20:36",
      "dep": "20:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "126",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "21:13",
      "dep": "21:15",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "KKHT": [
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "07:15",
      "dep": "07:17",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "125",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "07:05",
      "dep": "07:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "09:12",
      "dep": "09:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "09:54",
      "dep": "09:56",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "109",
      "trainName": "চাঁপাইনবাবগঞ্জ সাটল-১",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "11:03",
      "dep": "11:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "128",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": "10:56",
      "dep": "11:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "78",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "13:21",
      "dep": "13:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "127",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "14:03",
      "dep": "14:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "110",
      "trainName": "চাঁপাইনবাবগঞ্জ সাটল-২",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": "14:55",
      "dep": "14:57",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "77",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "15:26",
      "dep": "15:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": "18:01",
      "dep": "18:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "19:56",
      "dep": "19:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "126",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "20:57",
      "dep": "21:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "20:46",
      "dep": "21:02",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "LTNR": [
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "07:05",
      "dep": "07:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "125",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "07:30",
      "dep": "07:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "09:00",
      "dep": "09:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "10:06",
      "dep": "10:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "128",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": "10:44",
      "dep": "10:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "109",
      "trainName": "চাঁপাইনবাবগঞ্জ সাটল-১",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "11:13",
      "dep": "11:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "78",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "13:11",
      "dep": "13:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "127",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "14:15",
      "dep": "14:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "110",
      "trainName": "চাঁপাইনবাবগঞ্জ সাটল-২",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": "14:45",
      "dep": "14:47",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "77",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "15:36",
      "dep": "15:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": "17:51",
      "dep": "17:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "20:06",
      "dep": "20:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "126",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "20:44",
      "dep": "20:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "21:10",
      "dep": "21:12",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "AUAB": [
    {
      "trainNo": "128",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": "10:32",
      "dep": "10:34",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "109",
      "trainName": "চাঁপাইনবাবগঞ্জ সাটল-১",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "11:24",
      "dep": "11:26",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "127",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "14:30",
      "dep": "14:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "110",
      "trainName": "চাঁপাইনবাবগঞ্জ সাটল-২",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": "14:32",
      "dep": "14:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "20:18",
      "dep": "20:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "21:22",
      "dep": "21:27",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "AUA": [
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "06:41",
      "dep": "06:51",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "125",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "07:43",
      "dep": "07:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": "08:47",
      "dep": "08:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "130",
      "trainName": "অপরাজিতা কমিউটার",
      "origin": "রহনপুর",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "09:34",
      "dep": "09:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "10:19",
      "dep": "10:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "78",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "12:56",
      "dep": "13:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "77",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "15:49",
      "dep": "15:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": "17:38",
      "dep": "17:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "129",
      "trainName": "অপরাজিতা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রহনপুর",
      "arr": "17:33",
      "dep": "17:43",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "126",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "20:20",
      "dep": "20:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "585",
      "trainName": "লোকাল",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রহনপুর",
      "arr": "22:35",
      "dep": "22:45",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "CNBJ": [
    {
      "trainNo": "792",
      "trainName": "বনলতা এক্সপ্রেস",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "06:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "6",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঈশ্বরদী জং",
      "arr": null,
      "dep": "08:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "130",
      "trainName": "অপরাজিতা কমিউটার",
      "origin": "রহনপুর",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "09:55",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "128",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "10:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "109",
      "trainName": "চাঁপাইনবাবগঞ্জ সাটল-১",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "11:50",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "110",
      "trainName": "চাঁপাইনবাবগঞ্জ সাটল-২",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "14:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "127",
      "trainName": "মল্লিকা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "15:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "129",
      "trainName": "অপরাজিতা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রহনপুর",
      "arr": null,
      "dep": "17:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "791",
      "trainName": "বনলতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "19:15",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "15",
      "trainName": "মহানন্দা মেইল",
      "origin": "খুলনা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "21:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "22:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "585",
      "trainName": "লোকাল",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রহনপুর",
      "arr": null,
      "dep": "22:15",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "MZRA": [
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "05:12",
      "dep": "05:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "111",
      "trainName": "ঈশ্বরদী-পাবনা শাটল-১",
      "origin": "ঈশ্বরদী জং",
      "destination": "পাবনা",
      "arr": "06:40",
      "dep": "06:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "08:43",
      "dep": "08:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "09:05",
      "dep": "09:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "12:15",
      "dep": "12:19",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "17:49",
      "dep": "17:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "18:38",
      "dep": "18:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "19:40",
      "dep": "20:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "112",
      "trainName": "পাবনা-ঈশ্বরদী শাটল-২",
      "origin": "পাবনা",
      "destination": "ঈশ্বরদী জং",
      "arr": "22:35",
      "dep": "22:37",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "MODI": [
    {
      "trainNo": "3131",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "ঢাকা ক্যান্টঃ",
      "destination": "নিউ জলপাইগুড়ি",
      "arr": "00:33",
      "dep": "00:37",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "01:12",
      "dep": "01:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "02:16",
      "dep": "02:22",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "05:23",
      "dep": "05:26",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "10:16",
      "dep": "10:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "17:40",
      "dep": "17:42",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "GFB": [
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "05:35",
      "dep": "05:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "17:30",
      "dep": "17:32",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "CMO": [
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "00:45",
      "dep": "00:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "01:16",
      "dep": "01:27",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "02:07",
      "dep": "02:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "02:24",
      "dep": "02:34",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "05:45",
      "dep": "05:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "08:58",
      "dep": "09:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "09:41",
      "dep": "09:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "09:44",
      "dep": "09:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "10:56",
      "dep": "11:00",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "12:31",
      "dep": "12:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "13:40",
      "dep": "13:49",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "13:48",
      "dep": "13:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "14:48",
      "dep": "14:51",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "17:16",
      "dep": "17:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "17:22",
      "dep": "17:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "18:23",
      "dep": "18:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "19:16",
      "dep": "19:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "23:04",
      "dep": "23:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "23:56",
      "dep": "23:58",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "GAK": [
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "05:56",
      "dep": "05:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "17:05",
      "dep": "17:07",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "BOO": [
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "01:00",
      "dep": "01:04",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "06:06",
      "dep": "06:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "09:56",
      "dep": "10:00",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "13:25",
      "dep": "13:29",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "16:55",
      "dep": "16:57",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "BRBE": [
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "00:53",
      "dep": "00:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "01:05",
      "dep": "01:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "01:51",
      "dep": "01:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "06:14",
      "dep": "06:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "09:14",
      "dep": "09:17",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "09:28",
      "dep": "09:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "10:05",
      "dep": "10:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "14:06",
      "dep": "14:09",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "15:37",
      "dep": "15:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "16:44",
      "dep": "16:49",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "17:38",
      "dep": "17:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "18:06",
      "dep": "18:09",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "18:59",
      "dep": "19:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "22:47",
      "dep": "22:50",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SNG": [
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "01:39",
      "dep": "01:49",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "06:22",
      "dep": "06:24",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "09:17",
      "dep": "09:23",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "16:37",
      "dep": "16:39",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "DIS": [
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "06:31",
      "dep": "06:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "16:28",
      "dep": "16:30",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "LMR": [
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "02:00",
      "dep": "02:04",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "06:41",
      "dep": "06:43",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "16:18",
      "dep": "16:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "17:44",
      "dep": "17:54",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "18:39",
      "dep": "18:47",
      "direction": "আপ",
      "isOperational": true
    }
  ],
  "ULP": [
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "00:31",
      "dep": "00:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "01:27",
      "dep": "01:32",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "01:30",
      "dep": "01:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "04:12",
      "dep": "04:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "06:52",
      "dep": "06:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "08:56",
      "dep": "08:59",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "09:33",
      "dep": "09:37",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "09:36",
      "dep": "09:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "10:27",
      "dep": "10:33",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "11:28",
      "dep": "11:35",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "3108",
      "trainName": "মৈত্রী এক্সপ্রেস",
      "origin": "কলকাতা",
      "destination": "ঢাকা ক্যান্টঃ",
      "arr": "12:59",
      "dep": "13:03",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "13:01",
      "dep": "13:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "14:27",
      "dep": "14:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "15:59",
      "dep": "16:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "15:48",
      "dep": "16:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "17:31",
      "dep": "17:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "17:59",
      "dep": "18:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "18:26",
      "dep": "18:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "22:26",
      "dep": "22:29",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SOV": [
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "07:02",
      "dep": "07:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "15:38",
      "dep": "15:41",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "JOI": [
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "01:44",
      "dep": "01:49",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "775",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "সিঃ বাজার",
      "destination": "ঢাকা",
      "arr": "06:25",
      "dep": "06:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "07:13",
      "dep": "07:16",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "08:38",
      "dep": "08:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "09:51",
      "dep": "09:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "11:48",
      "dep": "11:56",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "15:25",
      "dep": "15:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "15:28",
      "dep": "15:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "17:17",
      "dep": "17:19",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "18:05",
      "dep": "18:15",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "776",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "সিঃ বাজার",
      "arr": "19:05",
      "dep": "19:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "19:48",
      "dep": "19:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "23:17",
      "dep": "23:19",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "SJY": [
    {
      "trainNo": "775",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "সিঃ বাজার",
      "destination": "ঢাকা",
      "arr": "06:08",
      "dep": "06:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "776",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "সিঃ বাজার",
      "arr": "19:43",
      "dep": "19:45",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SJYB": [
    {
      "trainNo": "776",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "সিঃ বাজার",
      "arr": "20:10",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SMA": [
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "00:12",
      "dep": "00:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "01:11",
      "dep": "01:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "01:57",
      "dep": "01:59",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "775",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "সিঃ বাজার",
      "destination": "ঢাকা",
      "arr": "06:53",
      "dep": "06:56",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "07:24",
      "dep": "07:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "08:27",
      "dep": "08:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "10:01",
      "dep": "10:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "10:50",
      "dep": "10:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "12:43",
      "dep": "12:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "14:45",
      "dep": "14:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "15:15",
      "dep": "15:17",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "16:22",
      "dep": "16:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "17:06",
      "dep": "17:09",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "17:55",
      "dep": "17:58",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "18:18",
      "dep": "18:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "776",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "সিঃ বাজার",
      "arr": "18:55",
      "dep": "18:57",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "22:06",
      "dep": "22:09",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SYBD": [
    {
      "trainNo": "775",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "সিঃ বাজার",
      "destination": "ঢাকা",
      "arr": "07:03",
      "dep": "07:06",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "07:39",
      "dep": "07:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "3107",
      "trainName": "মৈত্রী এক্সপ্রেস",
      "origin": "ঢাকা ক্যান্টঃ",
      "destination": "কলকাতা",
      "arr": "10:05",
      "dep": "10:12",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "11:05",
      "dep": "11:17",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "15:00",
      "dep": "15:07",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "15:06",
      "dep": "15:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "15:41",
      "dep": "15:44",
      "direction": "আপ",
      "isOperational": true
    }
  ],
  "IBBD": [
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "00:54",
      "dep": "00:56",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "02:16",
      "dep": "02:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "02:46",
      "dep": "02:49",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "03:34",
      "dep": "03:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "04:50",
      "dep": "04:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "107",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ইব্রাহীমাবাদ",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "06:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "775",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "সিঃ বাজার",
      "destination": "ঢাকা",
      "arr": "07:18",
      "dep": "07:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "08:09",
      "dep": "08:11",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "07:53",
      "dep": "08:11",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "08:54",
      "dep": "09:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "10:20",
      "dep": "10:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "11:29",
      "dep": "11:34",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "11:33",
      "dep": "11:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "12:18",
      "dep": "12:26",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "12:25",
      "dep": "12:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "14:53",
      "dep": "14:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "15:19",
      "dep": "15:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "15:56",
      "dep": "15:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "16:48",
      "dep": "16:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "16:43",
      "dep": "16:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "776",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "সিঃ বাজার",
      "arr": "18:33",
      "dep": "18:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "18:38",
      "dep": "18:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "19:21",
      "dep": "19:27",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "108",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ঢাকা",
      "destination": "ইব্রাহীমাবাদ",
      "arr": "20:20",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "21:48",
      "dep": "21:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "22:54",
      "dep": "22:56",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "23:54",
      "dep": "23:56",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "TAGL": [
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "00:32",
      "dep": "00:34",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "05:12",
      "dep": "05:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "107",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ইব্রাহীমাবাদ",
      "destination": "ঢাকা",
      "arr": "06:50",
      "dep": "06:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "775",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "সিঃ বাজার",
      "destination": "ঢাকা",
      "arr": "07:40",
      "dep": "07:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "07:47",
      "dep": "07:49",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "08:32",
      "dep": "08:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "792",
      "trainName": "বনলতা এক্সপ্রেস",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঢাকা",
      "arr": "09:22",
      "dep": "09:36",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "10:25",
      "dep": "10:43",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "10:42",
      "dep": "10:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "11:54",
      "dep": "12:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "12:03",
      "dep": "12:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "14:28",
      "dep": "14:33",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "15:52",
      "dep": "15:54",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "16:26",
      "dep": "16:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "16:18",
      "dep": "16:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "17:10",
      "dep": "17:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "17:17",
      "dep": "17:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "776",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "সিঃ বাজার",
      "arr": "18:11",
      "dep": "18:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "18:53",
      "dep": "19:01",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "19:00",
      "dep": "19:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "794",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "19:46",
      "dep": "19:58",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "108",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ঢাকা",
      "destination": "ইব্রাহীমাবাদ",
      "arr": "19:57",
      "dep": "19:59",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "21:26",
      "dep": "21:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "22:32",
      "dep": "22:34",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "23:32",
      "dep": "23:34",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "MHRA": [
    {
      "trainNo": "107",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ইব্রাহীমাবাদ",
      "destination": "ঢাকা",
      "arr": "07:08",
      "dep": "07:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "08:53",
      "dep": "08:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "10:51",
      "dep": "11:00",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "14:05",
      "dep": "14:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": "14:46",
      "dep": "15:02",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "16:10",
      "dep": "16:14",
      "direction": "আপ",
      "isOperational": true
    }
  ],
  "MZRP": [
    {
      "trainNo": "107",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ইব্রাহীমাবাদ",
      "destination": "ঢাকা",
      "arr": "07:21",
      "dep": "07:26",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "775",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "সিঃ বাজার",
      "destination": "ঢাকা",
      "arr": "08:12",
      "dep": "08:16",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "09:07",
      "dep": "09:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "09:55",
      "dep": "10:00",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "11:08",
      "dep": "11:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "13:52",
      "dep": "13:54",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "15:57",
      "dep": "15:59",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "16:53",
      "dep": "16:57",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "776",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "সিঃ বাজার",
      "arr": "17:42",
      "dep": "17:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "19:27",
      "dep": "19:32",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "108",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ঢাকা",
      "destination": "ইব্রাহীমাবাদ",
      "arr": "19:31",
      "dep": "19:33",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "20:59",
      "dep": "21:02",
      "direction": "ডাউন",
      "isOperational": true
    }
  ],
  "HTCT": [
    {
      "trainNo": "107",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ইব্রাহীমাবাদ",
      "destination": "ঢাকা",
      "arr": "07:40",
      "dep": "07:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "775",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "সিঃ বাজার",
      "destination": "ঢাকা",
      "arr": "08:31",
      "dep": "08:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "11:25",
      "dep": "11:31",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "16:38",
      "dep": "16:42",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "108",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ঢাকা",
      "destination": "ইব্রাহীমাবাদ",
      "arr": "19:15",
      "dep": "19:17",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "MOCK": [
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "06:59",
      "dep": "07:09",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "107",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ইব্রাহীমাবাদ",
      "destination": "ঢাকা",
      "arr": "07:51",
      "dep": "07:55",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "775",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "সিঃ বাজার",
      "destination": "ঢাকা",
      "arr": "08:43",
      "dep": "08:58",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "09:35",
      "dep": "09:39",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "10:18",
      "dep": "10:22",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "13:26",
      "dep": "13:31",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "13:30",
      "dep": "13:32",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3108",
      "trainName": "মৈত্রী এক্সপ্রেস",
      "origin": "কলকাতা",
      "destination": "ঢাকা ক্যান্টঃ",
      "arr": "14:33",
      "dep": "14:37",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": "15:31",
      "dep": "15:40",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "17:18",
      "dep": "17:25",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "18:02",
      "dep": "18:10",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "794",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "20:39",
      "dep": "20:43",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "21:16",
      "dep": "21:20",
      "direction": "ডাউন",
      "isOperational": true
    }
  ],
  "JYR": [
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "03:32",
      "dep": "03:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "04:11",
      "dep": "04:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "06:18",
      "dep": "06:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "06:51",
      "dep": "06:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "07:36",
      "dep": "07:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "107",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ইব্রাহীমাবাদ",
      "destination": "ঢাকা",
      "arr": "08:15",
      "dep": "08:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "775",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "সিঃ বাজার",
      "destination": "ঢাকা",
      "arr": "09:14",
      "dep": "09:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "09:57",
      "dep": "10:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "11:06",
      "dep": "11:09",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "12:05",
      "dep": "12:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "13:12",
      "dep": "13:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "13:52",
      "dep": "13:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "15:21",
      "dep": "15:24",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "17:04",
      "dep": "17:07",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "776",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "সিঃ বাজার",
      "arr": "17:06",
      "dep": "17:09",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "17:48",
      "dep": "17:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "17:51",
      "dep": "17:54",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "18:36",
      "dep": "18:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "108",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ঢাকা",
      "destination": "ইব্রাহীমাবাদ",
      "arr": "18:51",
      "dep": "18:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "20:14",
      "dep": "20:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "20:21",
      "dep": "20:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "20:51",
      "dep": "21:00",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "21:36",
      "dep": "21:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "22:36",
      "dep": "22:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "23:36",
      "dep": "23:38",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "TGI": [
    {
      "trainNo": "107",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ইব্রাহীমাবাদ",
      "destination": "ঢাকা",
      "arr": "08:43",
      "dep": "08:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "10:27",
      "dep": "10:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "12:55",
      "dep": "12:57",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "DABB": [
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "04:02",
      "dep": "04:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "04:45",
      "dep": "04:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "05:25",
      "dep": "05:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "06:23",
      "dep": "06:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "06:47",
      "dep": "06:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "07:08",
      "dep": "07:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "08:10",
      "dep": "08:13",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "107",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ইব্রাহীমাবাদ",
      "destination": "ঢাকা",
      "arr": "08:55",
      "dep": "08:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "08:53",
      "dep": "08:58",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "09:33",
      "dep": "09:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "775",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "সিঃ বাজার",
      "destination": "ঢাকা",
      "arr": "09:43",
      "dep": "09:46",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "10:37",
      "dep": "10:39",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "10:38",
      "dep": "10:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "792",
      "trainName": "বনলতা এক্সপ্রেস",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঢাকা",
      "arr": "11:06",
      "dep": "11:09",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "12:34",
      "dep": "12:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "12:43",
      "dep": "12:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "13:35",
      "dep": "13:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "791",
      "trainName": "বনলতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "13:53",
      "dep": "13:58",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "14:22",
      "dep": "14:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "14:53",
      "dep": "14:58",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "15:48",
      "dep": "15:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": "16:32",
      "dep": "16:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "776",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "সিঃ বাজার",
      "arr": "16:38",
      "dep": "16:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": "17:23",
      "dep": "17:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "17:33",
      "dep": "17:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "18:20",
      "dep": "18:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "108",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ঢাকা",
      "destination": "ইব্রাহীমাবাদ",
      "arr": "18:23",
      "dep": "18:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "19:07",
      "dep": "19:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "19:53",
      "dep": "19:58",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "20:23",
      "dep": "20:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "20:45",
      "dep": "20:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "21:08",
      "dep": "21:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "794",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "21:37",
      "dep": "21:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "22:08",
      "dep": "22:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "23:08",
      "dep": "23:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "23:53",
      "dep": "23:58",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "DA": [
    {
      "trainNo": "770",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "04:40",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "05:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "766",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "05:25",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "06:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "06:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "06:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "07:20",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": null,
      "dep": "08:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "08:50",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": null,
      "dep": "09:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "09:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "107",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ইব্রাহীমাবাদ",
      "destination": "ঢাকা",
      "arr": "09:35",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "825",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "09:45",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "775",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "সিঃ বাজার",
      "destination": "ঢাকা",
      "arr": "10:15",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": null,
      "dep": "10:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "828",
      "trainName": "রুপসীবাংলা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": null,
      "dep": "10:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "11:05",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": null,
      "dep": "11:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "792",
      "trainName": "বনলতা এক্সপ্রেস",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "ঢাকা",
      "arr": "11:35",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": null,
      "dep": "12:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "754",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "13:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "791",
      "trainName": "বনলতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": null,
      "dep": "13:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "14:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "14:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "14:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "806",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "চিলাহাটি",
      "destination": "ঢাকা",
      "arr": "14:55",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "15:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": null,
      "dep": "15:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "776",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "সিঃ বাজার",
      "arr": null,
      "dep": "16:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "17:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": "17:05",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "108",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ঢাকা",
      "destination": "ইব্রাহীমাবাদ",
      "arr": null,
      "dep": "18:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "763",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "18:05",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "18:55",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "827",
      "trainName": "রুপসীবাংলা এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "19:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": null,
      "dep": "19:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "19:45",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": null,
      "dep": "20:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "826",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": null,
      "dep": "20:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "20:30",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": null,
      "dep": "20:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "760",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "21:15",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": null,
      "dep": "21:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "794",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "22:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "22:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": null,
      "dep": "23:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": null,
      "dep": "23:30",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "TJN": [
    {
      "trainNo": "99",
      "trainName": "ঢাকা কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "ঢাকা",
      "arr": "10:53",
      "dep": "10:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "12:26",
      "dep": "12:28",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "DACT": [
    {
      "trainNo": "769",
      "trainName": "ধুমকেতু এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "06:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "765",
      "trainName": "নীলসাগর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "07:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3107",
      "trainName": "মৈত্রী এক্সপ্রেস",
      "origin": "ঢাকা ক্যান্টঃ",
      "destination": "কলকাতা",
      "arr": null,
      "dep": "08:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": null,
      "dep": "08:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": null,
      "dep": "09:26",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": null,
      "dep": "10:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "5",
      "trainName": "রাজশাহী কমিউটার",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": null,
      "dep": "12:36",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "791",
      "trainName": "বনলতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": null,
      "dep": "13:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "753",
      "trainName": "সিল্কসিটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "14:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3108",
      "trainName": "মৈত্রী এক্সপ্রেস",
      "origin": "কলকাতা",
      "destination": "ঢাকা ক্যান্টঃ",
      "arr": "15:35",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": null,
      "dep": "15:41",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "776",
      "trainName": "সিরাজগঞ্জ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "সিঃ বাজার",
      "arr": null,
      "dep": "16:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "805",
      "trainName": "চিলাহাটি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "চিলাহাটি",
      "arr": null,
      "dep": "17:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "108",
      "trainName": "টাঙ্গাইল কমিউটার",
      "origin": "ঢাকা",
      "destination": "ইব্রাহীমাবাদ",
      "arr": null,
      "dep": "18:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "764",
      "trainName": "চিত্রা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": null,
      "dep": "19:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": null,
      "dep": "20:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": null,
      "dep": "21:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3131",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "ঢাকা ক্যান্টঃ",
      "destination": "নিউ জলপাইগুড়ি",
      "arr": null,
      "dep": "21:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": null,
      "dep": "22:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3132",
      "trainName": "মিতালী এক্সপ্রেস",
      "origin": "নিউ জলপাইগুড়ি",
      "destination": "ঢাকা ক্যান্টঃ",
      "arr": "22:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "759",
      "trainName": "পদ্মা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "23:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": null,
      "dep": "23:46",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "NIPR": [
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "06:29",
      "dep": "06:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "125",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "07:57",
      "dep": "07:59",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "130",
      "trainName": "অপরাজিতা কমিউটার",
      "origin": "রহনপুর",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "09:21",
      "dep": "09:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "129",
      "trainName": "অপরাজিতা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রহনপুর",
      "arr": "17:56",
      "dep": "17:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "126",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "20:05",
      "dep": "20:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "585",
      "trainName": "লোকাল",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রহনপুর",
      "arr": "22:58",
      "dep": "23:00",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "NHL": [
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "06:20",
      "dep": "06:22",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "125",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "08:06",
      "dep": "08:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "130",
      "trainName": "অপরাজিতা কমিউটার",
      "origin": "রহনপুর",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "09:12",
      "dep": "09:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "10:36",
      "dep": "10:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "78",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "12:38",
      "dep": "12:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "77",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "16:05",
      "dep": "16:07",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": "17:23",
      "dep": "17:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "129",
      "trainName": "অপরাজিতা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রহনপুর",
      "arr": "18:06",
      "dep": "18:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "126",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "19:55",
      "dep": "19:57",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "585",
      "trainName": "লোকাল",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রহনপুর",
      "arr": "23:08",
      "dep": "23:10",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "GBC": [
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": "06:10",
      "dep": "06:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "125",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "08:17",
      "dep": "08:19",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "130",
      "trainName": "অপরাজিতা কমিউটার",
      "origin": "রহনপুর",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": "09:00",
      "dep": "09:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "129",
      "trainName": "অপরাজিতা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রহনপুর",
      "arr": "18:18",
      "dep": "18:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "126",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": "19:43",
      "dep": "19:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "585",
      "trainName": "লোকাল",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রহনপুর",
      "arr": "23:20",
      "dep": "23:22",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "RIP": [
    {
      "trainNo": "16",
      "trainName": "মহানন্দা মেইল",
      "origin": "রহনপুর",
      "destination": "খুলনা",
      "arr": null,
      "dep": "06:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "125",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "08:30",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "130",
      "trainName": "অপরাজিতা কমিউটার",
      "origin": "রহনপুর",
      "destination": "চাঁপাইনবাবগঞ্জ",
      "arr": null,
      "dep": "08:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "57",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "ঈশ্বরদী জং",
      "destination": "রহনপুর",
      "arr": "11:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "78",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "12:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "77",
      "trainName": "রহনপুর কমিউটার",
      "origin": "রাজশাহী",
      "destination": "রহনপুর",
      "arr": "16:30",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "58",
      "trainName": "ঈশ্বরদী কমিউটার",
      "origin": "রহনপুর",
      "destination": "ঈশ্বরদী জং",
      "arr": null,
      "dep": "17:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "129",
      "trainName": "অপরাজিতা কমিউটার",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রহনপুর",
      "arr": "18:40",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "126",
      "trainName": "পুনর্ভবা কমিউটার",
      "origin": "রহনপুর",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "19:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "585",
      "trainName": "লোকাল",
      "origin": "চাঁপাইনবাবগঞ্জ",
      "destination": "রহনপুর",
      "arr": "23:50",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "JCG": [
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "06:19",
      "dep": "06:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "53",
      "trainName": "বেতনা কমিউটার",
      "origin": "খুলনা",
      "destination": "বেনাপোল",
      "arr": "07:48",
      "dep": "07:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "96",
      "trainName": "মোংলা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "মোংলা",
      "arr": "09:50",
      "dep": "09:52",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "12:55",
      "dep": "12:57",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "95",
      "trainName": "মোংলা কমিউটার",
      "origin": "মোংলা",
      "destination": "বেনাপোল",
      "arr": "15:49",
      "dep": "15:59",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "54",
      "trainName": "বেতনা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "খুলনা",
      "arr": "17:35",
      "dep": "17:37",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "NBN": [
    {
      "trainNo": "53",
      "trainName": "বেতনা কমিউটার",
      "origin": "খুলনা",
      "destination": "বেনাপোল",
      "arr": "08:08",
      "dep": "08:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "96",
      "trainName": "মোংলা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "মোংলা",
      "arr": "09:30",
      "dep": "09:32",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "95",
      "trainName": "মোংলা কমিউটার",
      "origin": "মোংলা",
      "destination": "বেনাপোল",
      "arr": "16:17",
      "dep": "16:19",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "54",
      "trainName": "বেতনা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "খুলনা",
      "arr": "17:15",
      "dep": "17:17",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BEN": [
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "07:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "53",
      "trainName": "বেতনা কমিউটার",
      "origin": "খুলনা",
      "destination": "বেনাপোল",
      "arr": "08:30",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "96",
      "trainName": "মোংলা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "মোংলা",
      "arr": null,
      "dep": "09:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3129",
      "trainName": "বন্ধন এক্সপ্রেস",
      "origin": "কলকাতা",
      "destination": "খুলনা",
      "arr": "09:45",
      "dep": "10:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "12:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "828",
      "trainName": "রুপসীবাংলা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "14:25",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "827",
      "trainName": "রুপসীবাংলা এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "15:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "3130",
      "trainName": "বন্ধন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "কলকাতা",
      "arr": "15:20",
      "dep": "16:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "95",
      "trainName": "মোংলা কমিউটার",
      "origin": "মোংলা",
      "destination": "বেনাপোল",
      "arr": "16:35",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "54",
      "trainName": "বেতনা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "খুলনা",
      "arr": null,
      "dep": "17:00",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "JG": [
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "10:56",
      "dep": "10:58",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "12:09",
      "dep": "12:11",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "18:48",
      "dep": "18:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": "20:09",
      "dep": "20:11",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "KSTC": [
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "01:12",
      "dep": "01:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "03:01",
      "dep": "03:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "03:41",
      "dep": "03:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "09:22",
      "dep": "09:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "10:06",
      "dep": "10:09",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "10:46",
      "dep": "10:49",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "11:35",
      "dep": "11:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "12:18",
      "dep": "12:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "16:12",
      "dep": "16:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "16:32",
      "dep": "16:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "17:57",
      "dep": "18:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "18:37",
      "dep": "18:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "19:22",
      "dep": "19:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": "20:19",
      "dep": "20:21",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "KST": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "03:49",
      "dep": "03:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "10:39",
      "dep": "10:41",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "12:29",
      "dep": "12:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "16:25",
      "dep": "16:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "16:20",
      "dep": "16:30",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "18:29",
      "dep": "18:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": "20:27",
      "dep": "20:29",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "CKF": [
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "10:26",
      "dep": "10:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "12:43",
      "dep": "12:46",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "18:08",
      "dep": "18:18",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": "20:40",
      "dep": "20:42",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "CCY": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "04:04",
      "dep": "04:06",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "09:47",
      "dep": "09:49",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "09:42",
      "dep": "09:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "10:17",
      "dep": "10:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "12:53",
      "dep": "12:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "16:07",
      "dep": "16:09",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "17:59",
      "dep": "18:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "18:18",
      "dep": "18:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "19:03",
      "dep": "19:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": "20:49",
      "dep": "20:51",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "KHK": [
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "02:36",
      "dep": "02:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "04:16",
      "dep": "04:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "09:36",
      "dep": "09:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "10:01",
      "dep": "10:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "09:22",
      "dep": "10:06",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "13:06",
      "dep": "13:09",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "15:56",
      "dep": "15:58",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "16:49",
      "dep": "16:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "17:47",
      "dep": "17:49",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "18:30",
      "dep": "18:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "18:51",
      "dep": "18:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": "21:01",
      "dep": "21:03",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "MCP": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "04:27",
      "dep": "04:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "09:11",
      "dep": "09:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "13:19",
      "dep": "13:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "15:46",
      "dep": "15:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "17:36",
      "dep": "17:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "18:40",
      "dep": "18:50",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": "21:12",
      "dep": "21:14",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "PAG": [
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "01:51",
      "dep": "01:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "04:38",
      "dep": "04:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "09:00",
      "dep": "09:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "09:21",
      "dep": "09:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "10:18",
      "dep": "10:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "10:59",
      "dep": "11:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "13:30",
      "dep": "13:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "15:36",
      "dep": "15:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "17:25",
      "dep": "17:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "18:35",
      "dep": "18:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "18:58",
      "dep": "19:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": "21:23",
      "dep": "21:25",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "KLHI": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "04:50",
      "dep": "04:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "08:46",
      "dep": "08:49",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "09:10",
      "dep": "09:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "10:29",
      "dep": "10:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": null,
      "dep": "12:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "13:43",
      "dep": "13:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "15:23",
      "dep": "15:26",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "17:00",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "17:05",
      "dep": "17:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "18:23",
      "dep": "18:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "19:10",
      "dep": "19:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": "21:35",
      "dep": "21:37",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "BGI": [
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "02:08",
      "dep": "02:18",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "05:02",
      "dep": "05:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "08:34",
      "dep": "08:36",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "10:35",
      "dep": "10:45",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "13:58",
      "dep": "14:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "15:13",
      "dep": "15:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "16:53",
      "dep": "16:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": "21:47",
      "dep": "21:50",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "SJE": [
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "08:23",
      "dep": "08:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "14:10",
      "dep": "14:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "16:43",
      "dep": "16:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": "21:58",
      "dep": "22:00",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "RB": [
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "01:50",
      "dep": "02:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "02:30",
      "dep": "02:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "05:20",
      "dep": "05:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "513",
      "trainName": "লোকাল",
      "origin": "রাজবাড়ী",
      "destination": "গোয়ালন্দঘাট",
      "arr": null,
      "dep": "06:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "101",
      "trainName": "রাজবাড়ি মেইল-১",
      "origin": "রাজবাড়ী",
      "destination": "ভাঙ্গা",
      "arr": null,
      "dep": "07:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "08:10",
      "dep": "08:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "10:15",
      "dep": "10:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "10:50",
      "dep": "11:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "102",
      "trainName": "রাজবাড়ি মেইল-২",
      "origin": "ভাঙ্গা",
      "destination": "কালুখালি জং",
      "arr": "11:01",
      "dep": "11:11",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "14:25",
      "dep": "14:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "14:40",
      "dep": "15:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "16:30",
      "dep": "16:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "17:30",
      "dep": "17:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "17:45",
      "dep": "18:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "105",
      "trainName": "রাজবাড়ি মেইল-৩",
      "origin": "কালুখালি জং",
      "destination": "ভাঙ্গা",
      "arr": "18:00",
      "dep": "18:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "106",
      "trainName": "রাজবাড়ি মেইল-৪",
      "origin": "ভাঙ্গা",
      "destination": "রাজবাড়ী",
      "arr": "22:00",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "507",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "রাজবাড়ী",
      "arr": "22:20",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "PCJ": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "05:39",
      "dep": "05:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "513",
      "trainName": "লোকাল",
      "origin": "রাজবাড়ী",
      "destination": "গোয়ালন্দঘাট",
      "arr": "06:25",
      "dep": "06:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "101",
      "trainName": "রাজবাড়ি মেইল-১",
      "origin": "রাজবাড়ী",
      "destination": "ভাঙ্গা",
      "arr": "07:09",
      "dep": "07:11",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "07:57",
      "dep": "08:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "102",
      "trainName": "রাজবাড়ি মেইল-২",
      "origin": "ভাঙ্গা",
      "destination": "কালুখালি জং",
      "arr": "10:50",
      "dep": "10:52",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "11:14",
      "dep": "11:16",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "14:27",
      "dep": "14:29",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "14:55",
      "dep": "14:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "16:18",
      "dep": "16:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "17:35",
      "dep": "17:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "105",
      "trainName": "রাজবাড়ি মেইল-৩",
      "origin": "কালুখালি জং",
      "destination": "ভাঙ্গা",
      "arr": "18:19",
      "dep": "18:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "106",
      "trainName": "রাজবাড়ি মেইল-৪",
      "origin": "ভাঙ্গা",
      "destination": "রাজবাড়ী",
      "arr": "21:40",
      "dep": "21:42",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "GLB": [
    {
      "trainNo": "513",
      "trainName": "লোকাল",
      "origin": "রাজবাড়ী",
      "destination": "গোয়ালন্দঘাট",
      "arr": "06:38",
      "dep": "06:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "07:45",
      "dep": "07:47",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "15:13",
      "dep": "15:16",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": "16:00",
      "dep": "16:03",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "GL": [
    {
      "trainNo": "513",
      "trainName": "লোকাল",
      "origin": "রাজবাড়ী",
      "destination": "গোয়ালন্দঘাট",
      "arr": "07:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "506",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": null,
      "dep": "07:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "505",
      "trainName": "লোকাল",
      "origin": "পোড়াদহ",
      "destination": "গোয়ালন্দঘাট",
      "arr": "15:30",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "508",
      "trainName": "লোকাল",
      "origin": "গোয়ালন্দঘাট",
      "destination": "পোড়াদহ জং",
      "arr": null,
      "dep": "15:50",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "KKX": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "05:49",
      "dep": "05:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "101",
      "trainName": "রাজবাড়ি মেইল-১",
      "origin": "রাজবাড়ী",
      "destination": "ভাঙ্গা",
      "arr": "07:19",
      "dep": "07:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "102",
      "trainName": "রাজবাড়ি মেইল-২",
      "origin": "ভাঙ্গা",
      "destination": "কালুখালি জং",
      "arr": "10:40",
      "dep": "10:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "14:17",
      "dep": "14:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "105",
      "trainName": "রাজবাড়ি মেইল-৩",
      "origin": "কালুখালি জং",
      "destination": "ভাঙ্গা",
      "arr": "18:29",
      "dep": "18:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "106",
      "trainName": "রাজবাড়ি মেইল-৪",
      "origin": "ভাঙ্গা",
      "destination": "রাজবাড়ী",
      "arr": "21:30",
      "dep": "21:32",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BVF": [
    {
      "trainNo": "101",
      "trainName": "রাজবাড়ি মেইল-১",
      "origin": "রাজবাড়ী",
      "destination": "ভাঙ্গা",
      "arr": "07:28",
      "dep": "07:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "102",
      "trainName": "রাজবাড়ি মেইল-২",
      "origin": "ভাঙ্গা",
      "destination": "কালুখালি জং",
      "arr": "10:31",
      "dep": "10:33",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "105",
      "trainName": "রাজবাড়ি মেইল-৩",
      "origin": "কালুখালি জং",
      "destination": "ভাঙ্গা",
      "arr": "18:38",
      "dep": "18:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "106",
      "trainName": "রাজবাড়ি মেইল-৪",
      "origin": "ভাঙ্গা",
      "destination": "রাজবাড়ী",
      "arr": "21:21",
      "dep": "21:23",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "AIB": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "06:01",
      "dep": "06:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "101",
      "trainName": "রাজবাড়ি মেইল-১",
      "origin": "রাজবাড়ী",
      "destination": "ভাঙ্গা",
      "arr": "07:36",
      "dep": "07:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "102",
      "trainName": "রাজবাড়ি মেইল-২",
      "origin": "ভাঙ্গা",
      "destination": "কালুখালি জং",
      "arr": "10:23",
      "dep": "10:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "11:32",
      "dep": "11:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "14:05",
      "dep": "14:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "17:18",
      "dep": "17:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "105",
      "trainName": "রাজবাড়ি মেইল-৩",
      "origin": "কালুখালি জং",
      "destination": "ভাঙ্গা",
      "arr": "18:46",
      "dep": "18:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "106",
      "trainName": "রাজবাড়ি মেইল-৪",
      "origin": "ভাঙ্গা",
      "destination": "রাজবাড়ী",
      "arr": "21:13",
      "dep": "21:15",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "FDP": [
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "01:13",
      "dep": "01:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "03:12",
      "dep": "03:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "06:17",
      "dep": "06:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "101",
      "trainName": "রাজবাড়ি মেইল-১",
      "origin": "রাজবাড়ী",
      "destination": "ভাঙ্গা",
      "arr": "07:51",
      "dep": "07:54",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "09:39",
      "dep": "09:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "102",
      "trainName": "রাজবাড়ি মেইল-২",
      "origin": "ভাঙ্গা",
      "destination": "কালুখালি জং",
      "arr": "10:09",
      "dep": "10:11",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "11:47",
      "dep": "11:49",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "13:50",
      "dep": "13:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "17:03",
      "dep": "17:06",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "18:22",
      "dep": "18:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "105",
      "trainName": "রাজবাড়ি মেইল-৩",
      "origin": "কালুখালি জং",
      "destination": "ভাঙ্গা",
      "arr": "19:00",
      "dep": "19:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "106",
      "trainName": "রাজবাড়ি মেইল-৪",
      "origin": "ভাঙ্গা",
      "destination": "রাজবাড়ী",
      "arr": "20:58",
      "dep": "21:01",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BKDA": [
    {
      "trainNo": "101",
      "trainName": "রাজবাড়ি মেইল-১",
      "origin": "রাজবাড়ী",
      "destination": "ভাঙ্গা",
      "arr": "08:04",
      "dep": "08:06",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "102",
      "trainName": "রাজবাড়ি মেইল-২",
      "origin": "ভাঙ্গা",
      "destination": "কালুখালি জং",
      "arr": "09:58",
      "dep": "10:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "105",
      "trainName": "রাজবাড়ি মেইল-৩",
      "origin": "কালুখালি জং",
      "destination": "ভাঙ্গা",
      "arr": "19:12",
      "dep": "19:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "106",
      "trainName": "রাজবাড়ি মেইল-৪",
      "origin": "ভাঙ্গা",
      "destination": "রাজবাড়ী",
      "arr": "20:46",
      "dep": "20:48",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "TLMA": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "06:36",
      "dep": "06:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "101",
      "trainName": "রাজবাড়ি মেইল-১",
      "origin": "রাজবাড়ী",
      "destination": "ভাঙ্গা",
      "arr": "08:15",
      "dep": "08:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "102",
      "trainName": "রাজবাড়ি মেইল-২",
      "origin": "ভাঙ্গা",
      "destination": "কালুখালি জং",
      "arr": "09:47",
      "dep": "09:49",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "12:05",
      "dep": "12:07",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "13:33",
      "dep": "13:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "16:46",
      "dep": "16:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "105",
      "trainName": "রাজবাড়ি মেইল-৩",
      "origin": "কালুখালি জং",
      "destination": "ভাঙ্গা",
      "arr": "19:22",
      "dep": "19:24",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "106",
      "trainName": "রাজবাড়ি মেইল-৪",
      "origin": "ভাঙ্গা",
      "destination": "রাজবাড়ী",
      "arr": "20:36",
      "dep": "20:38",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "PKXA": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "06:50",
      "dep": "06:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "101",
      "trainName": "রাজবাড়ি মেইল-১",
      "origin": "রাজবাড়ী",
      "destination": "ভাঙ্গা",
      "arr": "08:28",
      "dep": "08:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "102",
      "trainName": "রাজবাড়ি মেইল-২",
      "origin": "ভাঙ্গা",
      "destination": "কালুখালি জং",
      "arr": "09:33",
      "dep": "09:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "13:20",
      "dep": "13:22",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "105",
      "trainName": "রাজবাড়ি মেইল-৩",
      "origin": "কালুখালি জং",
      "destination": "ভাঙ্গা",
      "arr": "19:35",
      "dep": "19:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "106",
      "trainName": "রাজবাড়ি মেইল-৪",
      "origin": "ভাঙ্গা",
      "destination": "রাজবাড়ী",
      "arr": "20:23",
      "dep": "20:25",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BNGA": [
    {
      "trainNo": "796",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "00:40",
      "dep": "00:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "725",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "03:45",
      "dep": "03:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "07:01",
      "dep": "07:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "101",
      "trainName": "রাজবাড়ি মেইল-১",
      "origin": "রাজবাড়ী",
      "destination": "ভাঙ্গা",
      "arr": "08:45",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "726",
      "trainName": "সুন্দরবন এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "09:07",
      "dep": "09:09",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "102",
      "trainName": "রাজবাড়ি মেইল-২",
      "origin": "ভাঙ্গা",
      "destination": "কালুখালি জং",
      "arr": null,
      "dep": "09:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "12:24",
      "dep": "12:26",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "13:10",
      "dep": "13:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "16:28",
      "dep": "16:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "18:56",
      "dep": "18:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "105",
      "trainName": "রাজবাড়ি মেইল-৩",
      "origin": "কালুখালি জং",
      "destination": "ভাঙ্গা",
      "arr": "19:50",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "106",
      "trainName": "রাজবাড়ি মেইল-৪",
      "origin": "ভাঙ্গা",
      "destination": "রাজবাড়ী",
      "arr": null,
      "dep": "20:15",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BHGJ": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "07:11",
      "dep": "07:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "825",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "08:13",
      "dep": "08:16",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "828",
      "trainName": "রুপসীবাংলা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "11:47",
      "dep": "11:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "13:00",
      "dep": "13:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "827",
      "trainName": "রুপসীবাংলা এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "17:43",
      "dep": "17:46",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "826",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "21:03",
      "dep": "21:06",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SHCR": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "07:26",
      "dep": "07:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "12:37",
      "dep": "12:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "12:47",
      "dep": "12:49",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "16:03",
      "dep": "16:05",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "PDMA": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "07:39",
      "dep": "07:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "825",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "08:36",
      "dep": "08:46",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "12:24",
      "dep": "12:26",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "12:59",
      "dep": "13:01",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "15:51",
      "dep": "15:53",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "MAW": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "07:55",
      "dep": "07:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "12:08",
      "dep": "12:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "756",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢাকা",
      "arr": "13:14",
      "dep": "13:16",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "755",
      "trainName": "মধুমতি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রাজশাহী",
      "arr": "15:36",
      "dep": "15:38",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SRNR": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "08:05",
      "dep": "08:07",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "11:58",
      "dep": "12:00",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "NMTL": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "08:17",
      "dep": "08:27",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "GNDR": [
    {
      "trainNo": "25",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "08:50",
      "dep": "08:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "26",
      "trainName": "নকশিকাঁথা কমিউটার",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "11:29",
      "dep": "11:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "795",
      "trainName": "বেনাপোল এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "20:04",
      "dep": "20:09",
      "direction": "আপ",
      "isOperational": true
    }
  ],
  "RMDA": [
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "12:20",
      "dep": "12:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "16:46",
      "dep": "16:48",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BHPR": [
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "08:55",
      "dep": "08:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "12:29",
      "dep": "12:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "16:37",
      "dep": "16:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "19:26",
      "dep": "19:28",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "AKDI": [
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "12:39",
      "dep": "12:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "16:27",
      "dep": "16:29",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "NLGM": [
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "08:41",
      "dep": "08:43",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "12:48",
      "dep": "12:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "16:18",
      "dep": "16:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "19:40",
      "dep": "19:42",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "MDKJ": [
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "08:30",
      "dep": "08:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "12:58",
      "dep": "13:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "16:08",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "19:51",
      "dep": "19:54",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "GRKL": [
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "13:08",
      "dep": "13:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "15:58",
      "dep": "16:00",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SATR": [
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "13:21",
      "dep": "13:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "15:45",
      "dep": "15:47",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BOMR": [
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "08:09",
      "dep": "08:11",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "13:30",
      "dep": "13:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "15:36",
      "dep": "15:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "20:14",
      "dep": "20:16",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SHRL": [
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "13:42",
      "dep": "13:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "15:24",
      "dep": "15:26",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BMPN": [
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "13:51",
      "dep": "13:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "15:15",
      "dep": "15:17",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BYSR": [
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "13:59",
      "dep": "14:01",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "15:07",
      "dep": "15:09",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "KSNI": [
    {
      "trainNo": "825",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "07:41",
      "dep": "07:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "07:44",
      "dep": "07:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "828",
      "trainName": "রুপসীবাংলা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "12:19",
      "dep": "12:22",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "14:09",
      "dep": "14:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": "14:56",
      "dep": "14:59",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "827",
      "trainName": "রুপসীবাংলা এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "17:08",
      "dep": "17:11",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "20:40",
      "dep": "20:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "826",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "21:34",
      "dep": "21:37",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BYTG": [
    {
      "trainNo": "103",
      "trainName": "ভাটিয়াপাড়া মেইল",
      "origin": "কালুখালি জং",
      "destination": "ভাটিয়াপাড়া ঘাট",
      "arr": "14:25",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "104",
      "trainName": "ভাটিয়াপাড়া মেইলমিউটার",
      "origin": "ভাটিয়াপাড়া",
      "destination": "কালুখালি জং",
      "arr": null,
      "dep": "14:50",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "CHPT": [
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "07:32",
      "dep": "07:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "20:52",
      "dep": "20:54",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "CHBG": [
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "07:18",
      "dep": "07:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "21:06",
      "dep": "21:08",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "CHDL": [
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "07:05",
      "dep": "07:07",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "21:19",
      "dep": "21:21",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "GPLJ": [
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "06:50",
      "dep": "06:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "21:33",
      "dep": "21:38",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "KATA": [
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": "06:39",
      "dep": "06:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "21:49",
      "dep": "21:51",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "GOBR": [
    {
      "trainNo": "783",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "গোবরা",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "06:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "784",
      "trainName": "টুঙ্গীপাড়া এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "গোবরা",
      "arr": "22:10",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "DHCR": [
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "06:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "21:15",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BDHT": [
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "06:41",
      "dep": "06:43",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "20:48",
      "dep": "20:50",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "KSPR": [
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "06:57",
      "dep": "06:59",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "20:30",
      "dep": "20:32",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SRJP": [
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "07:13",
      "dep": "07:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "20:12",
      "dep": "20:14",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "TNBD": [
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "07:26",
      "dep": "07:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "19:58",
      "dep": "20:00",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "DUBA": [
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "07:36",
      "dep": "07:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "19:49",
      "dep": "19:51",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "RUGR": [
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "07:47",
      "dep": "07:49",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "19:35",
      "dep": "19:38",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "PBNA": [
    {
      "trainNo": "111",
      "trainName": "ঈশ্বরদী-পাবনা শাটল-১",
      "origin": "ঈশ্বরদী জং",
      "destination": "পাবনা",
      "arr": "07:30",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "08:01",
      "dep": "08:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "08:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "19:23",
      "dep": "19:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "21:00",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "112",
      "trainName": "পাবনা-ঈশ্বরদী শাটল-২",
      "origin": "পাবনা",
      "destination": "ঈশ্বরদী জং",
      "arr": null,
      "dep": "22:00",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "TBNA": [
    {
      "trainNo": "111",
      "trainName": "ঈশ্বরদী-পাবনা শাটল-১",
      "origin": "ঈশ্বরদী জং",
      "destination": "পাবনা",
      "arr": "07:10",
      "dep": "07:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "08:16",
      "dep": "08:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "08:38",
      "dep": "08:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "19:08",
      "dep": "19:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "20:33",
      "dep": "20:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "112",
      "trainName": "পাবনা-ঈশ্বরদী শাটল-২",
      "origin": "পাবনা",
      "destination": "ঈশ্বরদী জং",
      "arr": "22:10",
      "dep": "22:12",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "DSRA": [
    {
      "trainNo": "111",
      "trainName": "ঈশ্বরদী-পাবনা শাটল-১",
      "origin": "ঈশ্বরদী জং",
      "destination": "পাবনা",
      "arr": "06:54",
      "dep": "06:56",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "779",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "ঢালারচর",
      "destination": "রাজশাহী",
      "arr": "08:30",
      "dep": "08:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "808",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "পাবনা",
      "destination": "ঢাকা",
      "arr": "08:53",
      "dep": "08:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "780",
      "trainName": "ঢালারচর এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "ঢালারচর",
      "arr": "18:52",
      "dep": "18:54",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "807",
      "trainName": "পাবনা-ঢাকা প্রস্তাবিত এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পাবনা",
      "arr": "20:17",
      "dep": "20:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "112",
      "trainName": "পাবনা-ঈশ্বরদী শাটল-২",
      "origin": "পাবনা",
      "destination": "ঈশ্বরদী জং",
      "arr": "22:22",
      "dep": "22:25",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "MDNR": [
    {
      "trainNo": "96",
      "trainName": "মোংলা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "মোংলা",
      "arr": "11:21",
      "dep": "11:24",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "95",
      "trainName": "মোংলা কমিউটার",
      "origin": "মোংলা",
      "destination": "বেনাপোল",
      "arr": "13:56",
      "dep": "13:58",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "KTKL": [
    {
      "trainNo": "96",
      "trainName": "মোংলা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "মোংলা",
      "arr": "11:38",
      "dep": "11:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "95",
      "trainName": "মোংলা কমিউটার",
      "origin": "মোংলা",
      "destination": "বেনাপোল",
      "arr": "13:40",
      "dep": "13:42",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "CHTB": [
    {
      "trainNo": "96",
      "trainName": "মোংলা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "মোংলা",
      "arr": "11:47",
      "dep": "11:49",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "95",
      "trainName": "মোংলা কমিউটার",
      "origin": "মোংলা",
      "destination": "বেনাপোল",
      "arr": "13:31",
      "dep": "13:33",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "MOGA": [
    {
      "trainNo": "96",
      "trainName": "মোংলা কমিউটার",
      "origin": "বেনাপোল",
      "destination": "মোংলা",
      "arr": "12:30",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "95",
      "trainName": "মোংলা কমিউটার",
      "origin": "মোংলা",
      "destination": "বেনাপোল",
      "arr": null,
      "dep": "13:00",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "MOGP": [
    {
      "trainNo": "95",
      "trainName": "মোংলা কমিউটার",
      "origin": "মোংলা",
      "destination": "বেনাপোল",
      "arr": null,
      "dep": "13:09",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "NARL": [
    {
      "trainNo": "825",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "07:13",
      "dep": "07:16",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "828",
      "trainName": "রুপসীবাংলা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বেনাপোল",
      "arr": "12:42",
      "dep": "12:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "827",
      "trainName": "রুপসীবাংলা এক্সপ্রেস",
      "origin": "বেনাপোল",
      "destination": "ঢাকা",
      "arr": "16:44",
      "dep": "16:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "826",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "22:03",
      "dep": "22:06",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "LHGR": [
    {
      "trainNo": "825",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "খুলনা",
      "destination": "ঢাকা",
      "arr": "07:29",
      "dep": "07:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "826",
      "trainName": "জাহানাবাদ এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "খুলনা",
      "arr": "21:48",
      "dep": "21:50",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "ADM": [
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "06:40",
      "dep": "06:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "10:06",
      "dep": "10:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "11:59",
      "dep": "12:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "13:00",
      "dep": "13:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "18:50",
      "dep": "18:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "20:10",
      "dep": "20:12",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "NTP": [
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "06:48",
      "dep": "06:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "08:56",
      "dep": "09:58",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "11:51",
      "dep": "11:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "13:08",
      "dep": "13:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "18:58",
      "dep": "19:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "20:01",
      "dep": "20:03",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "AFNR": [
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "06:58",
      "dep": "07:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "09:25",
      "dep": "09:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "11:41",
      "dep": "11:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "13:26",
      "dep": "13:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "19:08",
      "dep": "19:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "19:51",
      "dep": "19:53",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "TOA": [
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "07:08",
      "dep": "07:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "09:15",
      "dep": "09:18",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "11:28",
      "dep": "11:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "11:23",
      "dep": "11:33",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "13:36",
      "dep": "13:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "15:13",
      "dep": "15:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "15:43",
      "dep": "15:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "19:41",
      "dep": "19:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "19:20",
      "dep": "19:46",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "23:40",
      "dep": "23:42",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "PCPM": [
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "07:18",
      "dep": "07:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "09:05",
      "dep": "09:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "11:13",
      "dep": "11:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "13:46",
      "dep": "13:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "19:31",
      "dep": "19:33",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "19:54",
      "dep": "19:56",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "KFO": [
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "07:27",
      "dep": "07:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "08:56",
      "dep": "08:58",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "11:04",
      "dep": "11:06",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "13:56",
      "dep": "13:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "15:18",
      "dep": "15:31",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "19:21",
      "dep": "19:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "20:04",
      "dep": "20:06",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "BGC": [
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "02:13",
      "dep": "02:16",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "04:20",
      "dep": "04:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "07:42",
      "dep": "07:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "08:38",
      "dep": "08:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "10:09",
      "dep": "10:19",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "10:46",
      "dep": "10:51",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "11:53",
      "dep": "12:01",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "12:41",
      "dep": "12:44",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "14:11",
      "dep": "14:16",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "15:00",
      "dep": "15:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "14:49",
      "dep": "15:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "15:36",
      "dep": "15:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "19:03",
      "dep": "19:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "20:20",
      "dep": "20:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "21:45",
      "dep": "21:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "23:15",
      "dep": "23:20",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "GBL": [
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "07:59",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "08:24",
      "dep": "08:26",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "10:20",
      "dep": "10:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "14:28",
      "dep": "14:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "18:49",
      "dep": "18:51",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "20:37",
      "dep": "20:39",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "SUO": [
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "08:10",
      "dep": "08:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "08:00",
      "dep": "08:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "10:09",
      "dep": "10:11",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "12:19",
      "dep": "12:32",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "14:49",
      "dep": "14:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "18:39",
      "dep": "18:41",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "20:47",
      "dep": "20:49",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "SADC": [
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "07:51",
      "dep": "07:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "08:17",
      "dep": "08:19",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "10:02",
      "dep": "10:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "14:56",
      "dep": "14:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "18:32",
      "dep": "18:34",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "20:54",
      "dep": "20:56",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "VPA": [
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "07:41",
      "dep": "07:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "08:27",
      "dep": "08:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "09:52",
      "dep": "09:54",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "15:06",
      "dep": "15:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "18:22",
      "dep": "18:24",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "21:04",
      "dep": "21:26",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "STX": [
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "04:53",
      "dep": "04:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "07:27",
      "dep": "07:32",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "08:38",
      "dep": "08:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "09:40",
      "dep": "09:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "10:51",
      "dep": "10:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "12:09",
      "dep": "12:11",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "12:50",
      "dep": "12:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "14:10",
      "dep": "14:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "15:17",
      "dep": "15:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "16:11",
      "dep": "16:13",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "18:10",
      "dep": "18:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "21:11",
      "dep": "21:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "21:35",
      "dep": "21:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "22:42",
      "dep": "22:44",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SLMR": [
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "07:18",
      "dep": "07:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "08:49",
      "dep": "08:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "09:31",
      "dep": "09:33",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "15:58",
      "dep": "16:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "18:01",
      "dep": "18:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "21:45",
      "dep": "21:47",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "MMJ": [
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "01:30",
      "dep": "01:32",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": "07:10",
      "dep": "07:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "08:56",
      "dep": "08:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "09:23",
      "dep": "09:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "11:03",
      "dep": "11:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "13:02",
      "dep": "13:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "13:57",
      "dep": "13:59",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "15:46",
      "dep": "15:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "16:06",
      "dep": "16:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "17:53",
      "dep": "17:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "21:00",
      "dep": "21:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "21:53",
      "dep": "21:55",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "BNRP": [
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "01:17",
      "dep": "01:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "05:11",
      "dep": "05:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "492",
      "trainName": "লোকাল",
      "origin": "বোনারপাড়া জং",
      "destination": "সান্তাহার জং",
      "arr": null,
      "dep": "07:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": null,
      "dep": "07:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "09:08",
      "dep": "09:13",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "09:02",
      "dep": "09:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "11:15",
      "dep": "11:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "11:49",
      "dep": "11:52",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "13:13",
      "dep": "13:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "13:43",
      "dep": "13:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "15:58",
      "dep": "16:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "16:18",
      "dep": "16:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "16:30",
      "dep": "16:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "17:38",
      "dep": "17:43",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "20:20",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "20:45",
      "dep": "20:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "491",
      "trainName": "লোকাল",
      "origin": "সান্তাহার জং",
      "destination": "বোনারপাড়া জং",
      "arr": "22:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "22:15",
      "dep": "22:25",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BKW": [
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "07:11",
      "dep": "07:13",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "08:50",
      "dep": "08:52",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "09:24",
      "dep": "09:26",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "11:31",
      "dep": "11:45",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "13:28",
      "dep": "13:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "13:13",
      "dep": "13:33",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "16:34",
      "dep": "17:01",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "17:25",
      "dep": "17:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "20:00",
      "dep": "20:02",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "TMI": [
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "07:21",
      "dep": "07:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "08:40",
      "dep": "08:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "09:34",
      "dep": "09:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "17:10",
      "dep": "17:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "16:41",
      "dep": "17:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "19:50",
      "dep": "19:52",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "GBH": [
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "00:52",
      "dep": "00:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "05:37",
      "dep": "05:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "07:31",
      "dep": "07:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "08:27",
      "dep": "08:32",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "09:44",
      "dep": "09:49",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "11:24",
      "dep": "11:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "11:59",
      "dep": "12:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "12:52",
      "dep": "12:57",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "13:45",
      "dep": "13:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "16:28",
      "dep": "16:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "16:10",
      "dep": "16:33",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "17:03",
      "dep": "17:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "17:20",
      "dep": "17:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "19:37",
      "dep": "19:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "20:20",
      "dep": "20:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "21:47",
      "dep": "21:52",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "KPLA": [
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "07:46",
      "dep": "07:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "08:15",
      "dep": "08:17",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "10:00",
      "dep": "10:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "15:56",
      "dep": "15:58",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "17:36",
      "dep": "17:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "19:25",
      "dep": "19:27",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "KMW": [
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "08:05",
      "dep": "08:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "07:56",
      "dep": "08:10",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "10:10",
      "dep": "10:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "15:45",
      "dep": "15:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "17:46",
      "dep": "17:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "19:15",
      "dep": "19:17",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "NLG": [
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "07:54",
      "dep": "07:56",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "08:19",
      "dep": "08:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "10:21",
      "dep": "10:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "12:17",
      "dep": "12:30",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "15:34",
      "dep": "15:36",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "17:57",
      "dep": "17:59",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "19:04",
      "dep": "19:06",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BMV": [
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "06:09",
      "dep": "06:11",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "07:42",
      "dep": "07:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "08:31",
      "dep": "08:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "10:52",
      "dep": "10:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "10:33",
      "dep": "10:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "12:04",
      "dep": "12:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "12:33",
      "dep": "12:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "14:21",
      "dep": "14:24",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "15:20",
      "dep": "15:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "17:37",
      "dep": "17:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "18:09",
      "dep": "18:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "18:51",
      "dep": "18:54",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "19:48",
      "dep": "19:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "21:15",
      "dep": "21:18",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "HNJ": [
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "07:33",
      "dep": "07:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "08:41",
      "dep": "08:43",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "11:05",
      "dep": "11:07",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "15:10",
      "dep": "15:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "18:19",
      "dep": "18:21",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "18:42",
      "dep": "18:44",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "CON": [
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "07:24",
      "dep": "07:26",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "08:50",
      "dep": "08:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "11:15",
      "dep": "11:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "14:59",
      "dep": "15:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "18:29",
      "dep": "18:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "18:15",
      "dep": "18:35",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "PRC": [
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "06:29",
      "dep": "06:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "07:13",
      "dep": "07:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "09:01",
      "dep": "09:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "10:34",
      "dep": "10:36",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "11:42",
      "dep": "11:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "11:25",
      "dep": "11:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "12:53",
      "dep": "12:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "14:42",
      "dep": "14:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "14:37",
      "dep": "14:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "17:58",
      "dep": "18:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "17:52",
      "dep": "18:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "18:40",
      "dep": "18:43",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "19:28",
      "dep": "19:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "20:56",
      "dep": "20:58",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "ADU": [
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "07:00",
      "dep": "07:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "09:15",
      "dep": "09:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "11:58",
      "dep": "12:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "14:24",
      "dep": "14:26",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "17:30",
      "dep": "17:41",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "18:54",
      "dep": "18:56",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "KNA": [
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "04:25",
      "dep": "04:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "06:48",
      "dep": "06:51",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "06:43",
      "dep": "06:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "07:10",
      "dep": "07:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": "07:50",
      "dep": "07:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "64",
      "trainName": "লালমনি কমিউটার-২",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "07:41",
      "dep": "07:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "08:51",
      "dep": "08:54",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "461",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "09:20",
      "dep": "09:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "09:30",
      "dep": "09:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "10:15",
      "dep": "10:18",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "11:05",
      "dep": "11:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "12:08",
      "dep": "12:11",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "13:12",
      "dep": "13:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "14:14",
      "dep": "14:17",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": "14:13",
      "dep": "14:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "63",
      "trainName": "লালমনি কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "14:39",
      "dep": "14:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "415",
      "trainName": "লোকাল",
      "origin": "রমনাবাজার",
      "destination": "রংপুর",
      "arr": "14:54",
      "dep": "14:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "15:05",
      "dep": "15:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "416",
      "trainName": "লোকাল",
      "origin": "রংপুর",
      "destination": "কুড়িগ্রাম",
      "arr": "16:21",
      "dep": "16:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "17:03",
      "dep": "17:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "17:43",
      "dep": "17:46",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "97",
      "trainName": "কুড়িগ্রাম সাটল",
      "origin": "লালমনিরহাট",
      "destination": "কুড়িগ্রাম",
      "arr": "17:33",
      "dep": "18:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "18:16",
      "dep": "18:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": "18:43",
      "dep": "18:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "19:10",
      "dep": "19:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "19:03",
      "dep": "19:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "462",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "19:52",
      "dep": "19:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": "20:20",
      "dep": "20:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "98",
      "trainName": "কুড়িগ্রাম সাটল",
      "origin": "কুড়িগ্রাম",
      "destination": "লালমনিরহাট",
      "arr": "20:15",
      "dep": "20:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "23:43",
      "dep": "23:46",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "MRBG": [
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "07:23",
      "dep": "07:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "64",
      "trainName": "লালমনি কমিউটার-২",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "07:15",
      "dep": "07:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "08:38",
      "dep": "08:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "461",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "09:34",
      "dep": "09:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "10:01",
      "dep": "10:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": "14:00",
      "dep": "14:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "63",
      "trainName": "লালমনি কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "14:52",
      "dep": "14:54",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "415",
      "trainName": "লোকাল",
      "origin": "রমনাবাজার",
      "destination": "রংপুর",
      "arr": "15:09",
      "dep": "15:11",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "416",
      "trainName": "লোকাল",
      "origin": "রংপুর",
      "destination": "কুড়িগ্রাম",
      "arr": "16:08",
      "dep": "16:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "16:50",
      "dep": "16:52",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": "19:00",
      "dep": "19:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "462",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "19:39",
      "dep": "19:41",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "RNP": [
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "03:58",
      "dep": "04:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "64",
      "trainName": "লালমনি কমিউটার-২",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "06:57",
      "dep": "07:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "07:38",
      "dep": "07:43",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": "08:13",
      "dep": "08:23",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "08:18",
      "dep": "08:25",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "461",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "09:50",
      "dep": "09:55",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "10:16",
      "dep": "10:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "10:35",
      "dep": "10:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": "13:42",
      "dep": "13:47",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "63",
      "trainName": "লালমনি কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "15:07",
      "dep": "15:12",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "415",
      "trainName": "লোকাল",
      "origin": "রমনাবাজার",
      "destination": "রংপুর",
      "arr": "15:25",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "416",
      "trainName": "লোকাল",
      "origin": "রংপুর",
      "destination": "কুড়িগ্রাম",
      "arr": null,
      "dep": "15:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "15:48",
      "dep": "15:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "16:34",
      "dep": "16:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "771",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "রংপুর",
      "arr": "19:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": "19:15",
      "dep": "19:26",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "462",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "19:21",
      "dep": "19:26",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "772",
      "trainName": "রংপুর এক্সপ্রেস",
      "origin": "রংপুর",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "20:00",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SPM": [
    {
      "trainNo": "64",
      "trainName": "লালমনি কমিউটার-২",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "06:40",
      "dep": "06:42",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "07:58",
      "dep": "08:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "07:45",
      "dep": "08:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "461",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "10:10",
      "dep": "10:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "10:55",
      "dep": "10:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": "13:25",
      "dep": "13:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "63",
      "trainName": "লালমনি কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "15:27",
      "dep": "15:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "16:09",
      "dep": "16:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "462",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "19:04",
      "dep": "19:06",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": "19:41",
      "dep": "19:43",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "AWGJ": [
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "07:36",
      "dep": "07:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "461",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "10:32",
      "dep": "10:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "11:04",
      "dep": "11:06",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "63",
      "trainName": "লালমনি কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "15:36",
      "dep": "15:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "15:59",
      "dep": "16:01",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "462",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "18:55",
      "dep": "18:57",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": "19:50",
      "dep": "19:52",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "BDG": [
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "03:29",
      "dep": "03:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "64",
      "trainName": "লালমনি কমিউটার-২",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "06:25",
      "dep": "06:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "07:25",
      "dep": "07:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "08:14",
      "dep": "08:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": "08:51",
      "dep": "08:54",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "10:05",
      "dep": "10:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "461",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "10:42",
      "dep": "10:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "11:14",
      "dep": "11:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": "13:10",
      "dep": "13:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "63",
      "trainName": "লালমনি কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "15:46",
      "dep": "15:49",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "15:40",
      "dep": "15:51",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "16:26",
      "dep": "16:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "462",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "18:45",
      "dep": "18:47",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": "20:00",
      "dep": "20:03",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "KVI": [
    {
      "trainNo": "64",
      "trainName": "লালমনি কমিউটার-২",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "06:12",
      "dep": "06:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "07:12",
      "dep": "07:14",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "07:28",
      "dep": "08:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "09:52",
      "dep": "09:54",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "461",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "10:58",
      "dep": "11:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "59",
      "trainName": "রামসাগর মেইল",
      "origin": "বোনারপাড়া জং",
      "destination": "পার্বতীপুর জং",
      "arr": "11:28",
      "dep": "11:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": "12:57",
      "dep": "12:59",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "60",
      "trainName": "রামসাগর মেইল",
      "origin": "পার্বতীপুর জং",
      "destination": "বোনারপাড়া জং",
      "arr": "15:17",
      "dep": "15:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "63",
      "trainName": "লালমনি কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "16:00",
      "dep": "16:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "16:40",
      "dep": "16:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "462",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "18:32",
      "dep": "18:34",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": "20:14",
      "dep": "20:16",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "CN": [
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "02:05",
      "dep": "02:07",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "04:25",
      "dep": "04:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "08:02",
      "dep": "08:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "08:50",
      "dep": "08:52",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "09:39",
      "dep": "09:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "10:05",
      "dep": "10:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "11:34",
      "dep": "11:36",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": "11:57",
      "dep": "12:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "17:40",
      "dep": "17:43",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "18:40",
      "dep": "18:42",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "18:34",
      "dep": "18:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "23:30",
      "dep": "23:32",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "KWG": [
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "08:14",
      "dep": "08:16",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "09:51",
      "dep": "10:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "18:21",
      "dep": "18:23",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "DGP": [
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "02:25",
      "dep": "02:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "04:45",
      "dep": "04:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "06:58",
      "dep": "07:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "08:21",
      "dep": "08:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "08:26",
      "dep": "08:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "09:36",
      "dep": "09:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "10:15",
      "dep": "10:25",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "11:07",
      "dep": "11:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": "11:28",
      "dep": "11:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "794",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "14:12",
      "dep": "14:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "18:00",
      "dep": "18:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "18:05",
      "dep": "18:13",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "19:00",
      "dep": "19:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "23:05",
      "dep": "23:13",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BLE": [
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "10:50",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": null,
      "dep": "11:10",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "MMQ": [
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "07:50",
      "dep": "07:52",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "18:54",
      "dep": "18:56",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "KCQ": [
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "08:42",
      "dep": "08:45",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "17:52",
      "dep": "17:54",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "MGU": [
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "09:00",
      "dep": "09:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "17:34",
      "dep": "17:36",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "STGJ": [
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "03:01",
      "dep": "03:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "05:20",
      "dep": "05:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "07:43",
      "dep": "07:46",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "07:35",
      "dep": "07:48",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "09:02",
      "dep": "09:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "09:35",
      "dep": "09:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "10:34",
      "dep": "10:36",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "17:19",
      "dep": "17:21",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "18:48",
      "dep": "18:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "19:35",
      "dep": "19:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "22:32",
      "dep": "22:34",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "SLNS": [
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "09:46",
      "dep": "09:48",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "17:09",
      "dep": "17:11",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "PIX": [
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "03:17",
      "dep": "03:19",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "05:36",
      "dep": "05:39",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "07:25",
      "dep": "07:27",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "08:05",
      "dep": "08:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "08:46",
      "dep": "08:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "10:15",
      "dep": "10:17",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "10:00",
      "dep": "10:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "794",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "13:20",
      "dep": "13:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "16:57",
      "dep": "17:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "19:06",
      "dep": "19:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "19:51",
      "dep": "19:53",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "22:16",
      "dep": "22:18",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BFA": [
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "07:13",
      "dep": "07:15",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "10:30",
      "dep": "10:32",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "16:45",
      "dep": "16:47",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "19:18",
      "dep": "19:20",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "SIS": [
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "03:34",
      "dep": "03:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "08:16",
      "dep": "08:30",
      "direction": "ডাউন",
      "isOperational": true
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "09:57",
      "dep": "09:59",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "10:41",
      "dep": "10:43",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "16:34",
      "dep": "16:36",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "THRD": [
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "03:43",
      "dep": "03:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "06:02",
      "dep": "06:05",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "06:51",
      "dep": "06:54",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "08:02",
      "dep": "08:05",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "08:33",
      "dep": "08:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "09:47",
      "dep": "09:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "10:51",
      "dep": "10:56",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "794",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "12:50",
      "dep": "12:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "16:23",
      "dep": "16:26",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "19:38",
      "dep": "19:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "20:15",
      "dep": "20:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "21:51",
      "dep": "21:54",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "AKNG": [
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "11:05",
      "dep": "11:08",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "16:12",
      "dep": "16:14",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "RUH": [
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "04:02",
      "dep": "04:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "06:33",
      "dep": "06:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "06:22",
      "dep": "06:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "07:46",
      "dep": "07:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "09:29",
      "dep": "09:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "11:17",
      "dep": "11:19",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "16:01",
      "dep": "16:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "20:00",
      "dep": "20:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "20:33",
      "dep": "20:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "21:34",
      "dep": "21:36",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "QST": [
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "04:15",
      "dep": "04:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "06:21",
      "dep": "06:23",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "06:47",
      "dep": "06:49",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "07:36",
      "dep": "07:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": "09:18",
      "dep": "09:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "09:02",
      "dep": "09:23",
      "direction": "আপ",
      "isOperational": true
    },
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "11:28",
      "dep": "11:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "15:50",
      "dep": "15:52",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "20:12",
      "dep": "20:14",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "20:42",
      "dep": "20:44",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": "21:25",
      "dep": "21:27",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "NYB": [
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": "06:10",
      "dep": "06:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "11:39",
      "dep": "11:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": "15:39",
      "dep": "15:41",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "20:25",
      "dep": "20:27",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "PCGH": [
    {
      "trainNo": "803",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "রাজশাহী",
      "destination": "পঞ্চগড়",
      "arr": "04:40",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "768",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "সান্তাহার জং",
      "arr": null,
      "dep": "06:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "757",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "07:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "758",
      "trainName": "দ্রুতযান এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "07:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "804",
      "trainName": "বাংলাবান্ধা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "রাজশাহী",
      "arr": null,
      "dep": "09:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "793",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "09:50",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "41",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পার্বতীপুর জং",
      "destination": "পঞ্চগড়",
      "arr": "12:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "794",
      "trainName": "পঞ্চগড় এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "12:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "42",
      "trainName": "কাঞ্চন কমিউটার",
      "origin": "পঞ্চগড়",
      "destination": "পার্বতীপুর জং",
      "arr": null,
      "dep": "15:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "767",
      "trainName": "দোলনচাঁপা এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "পঞ্চগড়",
      "arr": "20:40",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "705",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "পঞ্চগড়",
      "arr": "21:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "706",
      "trainName": "একতা এক্সপ্রেস",
      "origin": "পঞ্চগড়",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "21:10",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "TTA": [
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "06:30",
      "dep": "06:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "06:58",
      "dep": "07:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "06:50",
      "dep": "07:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "64",
      "trainName": "লালমনি কমিউটার-২",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "08:02",
      "dep": "08:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "461",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "09:10",
      "dep": "09:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "09:02",
      "dep": "09:15",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": "10:06",
      "dep": "10:08",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "12:18",
      "dep": "12:20",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "13:22",
      "dep": "13:24",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": "13:26",
      "dep": "13:28",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "14:05",
      "dep": "14:07",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "63",
      "trainName": "লালমনি কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "14:20",
      "dep": "14:31",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "415",
      "trainName": "লোকাল",
      "origin": "রমনাবাজার",
      "destination": "রংপুর",
      "arr": "14:42",
      "dep": "14:47",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "416",
      "trainName": "লোকাল",
      "origin": "রংপুর",
      "destination": "কুড়িগ্রাম",
      "arr": "16:30",
      "dep": "16:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": "18:23",
      "dep": "18:35",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "19:01",
      "dep": "19:03",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "19:22",
      "dep": "19:24",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "462",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "20:02",
      "dep": "20:04",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "MHZ": [
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "06:17",
      "dep": "06:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": "06:37",
      "dep": "06:39",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "64",
      "trainName": "লালমনি কমিউটার-২",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "08:15",
      "dep": "08:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "461",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "08:57",
      "dep": "08:59",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "12:31",
      "dep": "12:33",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": "13:39",
      "dep": "13:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": "13:52",
      "dep": "13:54",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "63",
      "trainName": "লালমনি কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": "14:07",
      "dep": "14:09",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "19:35",
      "dep": "19:37",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "462",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "20:15",
      "dep": "20:17",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "LMH": [
    {
      "trainNo": "20",
      "trainName": "বগুড়া কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": null,
      "dep": "06:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "61",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "বিরল",
      "arr": null,
      "dep": "06:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "751",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "লালমনিরহাট",
      "arr": "07:20",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "08:25",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "64",
      "trainName": "লালমনি কমিউটার-২",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "08:30",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "65",
      "trainName": "বুড়িমারী কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": null,
      "dep": "08:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "461",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": null,
      "dep": "08:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "752",
      "trainName": "লালমনি এক্সপ্রেস",
      "origin": "লালমনিরহাট",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "09:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "21",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "12:45",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "66",
      "trainName": "বুড়িমারী কমিউটার-২",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "13:40",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "22",
      "trainName": "পদ্মরাগ কমিউটার",
      "origin": "লালমনিরহাট",
      "destination": "সান্তাহার জং",
      "arr": null,
      "dep": "13:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "13:40",
      "dep": "13:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "63",
      "trainName": "লালমনি কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "পার্বতীপুর জং",
      "arr": null,
      "dep": "14:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "62",
      "trainName": "দিনাজপুর কমিউটার",
      "origin": "বিরল",
      "destination": "লালমনিরহাট",
      "arr": "14:50",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "71",
      "trainName": "বুড়িমারী কমিউটার-৩",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": null,
      "dep": "15:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "97",
      "trainName": "কুড়িগ্রাম সাটল",
      "origin": "লালমনিরহাট",
      "destination": "কুড়িগ্রাম",
      "arr": null,
      "dep": "17:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "18:10",
      "dep": "18:30",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "18:25",
      "dep": "18:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "19",
      "trainName": "বগুড়া কমিউটার",
      "origin": "সান্তাহার জং",
      "destination": "লালমনিরহাট",
      "arr": "20:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "462",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "লালমনিরহাট",
      "arr": "20:30",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": null,
      "dep": "20:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "72",
      "trainName": "বুড়িমারী কমিউটার-৪",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "21:15",
      "dep": null,
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "98",
      "trainName": "কুড়িগ্রাম সাটল",
      "origin": "কুড়িগ্রাম",
      "destination": "লালমনিরহাট",
      "arr": "21:20",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "23:10",
      "dep": "23:20",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "AMU": [
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "08:09",
      "dep": "08:11",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "65",
      "trainName": "বুড়িমারী কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "08:55",
      "dep": "08:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "66",
      "trainName": "বুড়িমারী কমিউটার-২",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "13:19",
      "dep": "13:21",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "14:05",
      "dep": "14:07",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "71",
      "trainName": "বুড়িমারী কমিউটার-৩",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "15:15",
      "dep": "15:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "18:08",
      "dep": "18:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "20:55",
      "dep": "20:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "72",
      "trainName": "বুড়িমারী কমিউটার-৪",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "20:33",
      "dep": "21:00",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "NMHT": [
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "08:00",
      "dep": "08:02",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "65",
      "trainName": "বুড়িমারী কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "09:04",
      "dep": "09:06",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "66",
      "trainName": "বুড়িমারী কমিউটার-২",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "13:10",
      "dep": "13:12",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "71",
      "trainName": "বুড়িমারী কমিউটার-৩",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "15:24",
      "dep": "15:26",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "72",
      "trainName": "বুড়িমারী কমিউটার-৪",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "20:20",
      "dep": "20:22",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "21:04",
      "dep": "21:06",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "KKC": [
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "07:48",
      "dep": "07:50",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "65",
      "trainName": "বুড়িমারী কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "09:16",
      "dep": "09:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "66",
      "trainName": "বুড়িমারী কমিউটার-২",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "12:58",
      "dep": "13:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "14:25",
      "dep": "14:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "71",
      "trainName": "বুড়িমারী কমিউটার-৩",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "15:36",
      "dep": "15:38",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "17:52",
      "dep": "17:54",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "18:55",
      "dep": "18:57",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "72",
      "trainName": "বুড়িমারী কমিউটার-৪",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "20:07",
      "dep": "20:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "21:16",
      "dep": "21:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "22:43",
      "dep": "22:45",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "TSB": [
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "07:39",
      "dep": "07:41",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "65",
      "trainName": "বুড়িমারী কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "09:25",
      "dep": "09:27",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "66",
      "trainName": "বুড়িমারী কমিউটার-২",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "12:49",
      "dep": "12:51",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "14:34",
      "dep": "14:36",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "71",
      "trainName": "বুড়িমারী কমিউটার-৩",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "15:45",
      "dep": "15:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "17:43",
      "dep": "17:45",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "72",
      "trainName": "বুড়িমারী কমিউটার-৪",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "19:58",
      "dep": "20:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "21:25",
      "dep": "21:28",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "BMS": [
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "07:26",
      "dep": "07:28",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "65",
      "trainName": "বুড়িমারী কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "09:38",
      "dep": "09:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "66",
      "trainName": "বুড়িমারী কমিউটার-২",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "12:36",
      "dep": "12:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "71",
      "trainName": "বুড়িমারী কমিউটার-৩",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "15:58",
      "dep": "16:00",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "72",
      "trainName": "বুড়িমারী কমিউটার-৪",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "19:45",
      "dep": "19:47",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "21:39",
      "dep": "21:41",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "HBA": [
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "07:03",
      "dep": "07:06",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "65",
      "trainName": "বুড়িমারী কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "09:55",
      "dep": "09:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "66",
      "trainName": "বুড়িমারী কমিউটার-২",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "12:17",
      "dep": "12:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "15:02",
      "dep": "15:04",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "71",
      "trainName": "বুড়িমারী কমিউটার-৩",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "16:15",
      "dep": "16:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "17:16",
      "dep": "17:19",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "19:24",
      "dep": "19:26",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "72",
      "trainName": "বুড়িমারী কমিউটার-৪",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "19:12",
      "dep": "19:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "22:11",
      "dep": "22:13",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "22:02",
      "dep": "22:19",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "BKQ": [
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "06:50",
      "dep": "06:52",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "65",
      "trainName": "বুড়িমারী কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "10:09",
      "dep": "10:11",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "66",
      "trainName": "বুড়িমারী কমিউটার-২",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "12:04",
      "dep": "12:06",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "15:16",
      "dep": "15:18",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "71",
      "trainName": "বুড়িমারী কমিউটার-৩",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "16:29",
      "dep": "16:31",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "17:02",
      "dep": "17:04",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "72",
      "trainName": "বুড়িমারী কমিউটার-৪",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "18:57",
      "dep": "19:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "22:30",
      "dep": "22:33",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "BRX": [
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "06:38",
      "dep": "06:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "65",
      "trainName": "বুড়িমারী কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "10:20",
      "dep": "10:22",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "66",
      "trainName": "বুড়িমারী কমিউটার-২",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "11:53",
      "dep": "11:55",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "15:27",
      "dep": "15:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "16:51",
      "dep": "16:53",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "71",
      "trainName": "বুড়িমারী কমিউটার-৩",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "16:40",
      "dep": "16:58",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "72",
      "trainName": "বুড়িমারী কমিউটার-৪",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "18:46",
      "dep": "18:48",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "22:43",
      "dep": "22:45",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "PGM": [
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "06:13",
      "dep": "06:18",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "65",
      "trainName": "বুড়িমারী কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "10:38",
      "dep": "10:41",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "66",
      "trainName": "বুড়িমারী কমিউটার-২",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "11:34",
      "dep": "11:37",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "15:44",
      "dep": "15:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": "16:33",
      "dep": "16:36",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "71",
      "trainName": "বুড়িমারী কমিউটার-৩",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "17:14",
      "dep": "17:17",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "72",
      "trainName": "বুড়িমারী কমিউটার-৪",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "18:25",
      "dep": "18:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "20:00",
      "dep": "20:03",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": "21:35",
      "dep": "21:38",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "23:05",
      "dep": "23:10",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "BQX": [
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": null,
      "dep": "06:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "65",
      "trainName": "বুড়িমারী কমিউটার-১",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "11:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "66",
      "trainName": "বুড়িমারী কমিউটার-২",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": null,
      "dep": "11:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "713",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "সান্তাহার জং",
      "destination": "বুড়িমারী",
      "arr": "16:00",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "714",
      "trainName": "করতোয়া এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "সান্তাহার জং",
      "arr": null,
      "dep": "16:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "71",
      "trainName": "বুড়িমারী কমিউটার-৩",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "17:40",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "72",
      "trainName": "বুড়িমারী কমিউটার-৪",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": null,
      "dep": "18:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "809",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "বুড়িমারী",
      "arr": "20:20",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "810",
      "trainName": "বুড়িমারী এক্সপ্রেস",
      "origin": "বুড়িমারী",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "21:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "23:30",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "ALNG": [
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "06:28",
      "dep": "06:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "22:53",
      "dep": "22:55",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "SBNR": [
    {
      "trainNo": "456",
      "trainName": "লোকাল",
      "origin": "বুড়িমারী",
      "destination": "লালমনিরহাট",
      "arr": "07:15",
      "dep": "07:17",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "455",
      "trainName": "লোকাল",
      "origin": "লালমনিরহাট",
      "destination": "বুড়িমারী",
      "arr": "21:50",
      "dep": "21:52",
      "direction": "আপ",
      "isOperational": false
    }
  ],
  "SYB": [
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "09:27",
      "dep": "09:29",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "415",
      "trainName": "লোকাল",
      "origin": "রমনাবাজার",
      "destination": "রংপুর",
      "arr": "14:28",
      "dep": "14:30",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "416",
      "trainName": "লোকাল",
      "origin": "রংপুর",
      "destination": "কুড়িগ্রাম",
      "arr": "16:45",
      "dep": "16:47",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": "18:09",
      "dep": "18:11",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "RHT": [
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "09:38",
      "dep": "09:40",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "415",
      "trainName": "লোকাল",
      "origin": "রমনাবাজার",
      "destination": "রংপুর",
      "arr": "14:18",
      "dep": "14:20",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "416",
      "trainName": "লোকাল",
      "origin": "রংপুর",
      "destination": "কুড়িগ্রাম",
      "arr": "16:54",
      "dep": "16:56",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": "17:59",
      "dep": "18:01",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "THT": [
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "09:48",
      "dep": "09:50",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "415",
      "trainName": "লোকাল",
      "origin": "রমনাবাজার",
      "destination": "রংপুর",
      "arr": "14:07",
      "dep": "14:09",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "416",
      "trainName": "লোকাল",
      "origin": "রংপুর",
      "destination": "কুড়িগ্রাম",
      "arr": "17:05",
      "dep": "17:07",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": "17:48",
      "dep": "17:50",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "KRM": [
    {
      "trainNo": "797",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "ঢাকা",
      "destination": "কুড়িগ্রাম",
      "arr": "05:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "798",
      "trainName": "কুড়িগ্রাম এক্সপ্রেস",
      "origin": "কুড়িগ্রাম",
      "destination": "ঢাকা",
      "arr": null,
      "dep": "07:10",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "09:57",
      "dep": "10:02",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "415",
      "trainName": "লোকাল",
      "origin": "রমনাবাজার",
      "destination": "রংপুর",
      "arr": "13:55",
      "dep": "14:00",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "416",
      "trainName": "লোকাল",
      "origin": "রংপুর",
      "destination": "কুড়িগ্রাম",
      "arr": "17:20",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "421",
      "trainName": "লোকাল",
      "origin": "কুড়িগ্রাম",
      "destination": "পার্বতীপুর জং",
      "arr": null,
      "dep": "17:40",
      "direction": "ডাউন",
      "isOperational": false
    },
    {
      "trainNo": "97",
      "trainName": "কুড়িগ্রাম সাটল",
      "origin": "লালমনিরহাট",
      "destination": "কুড়িগ্রাম",
      "arr": "19:10",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "98",
      "trainName": "কুড়িগ্রাম সাটল",
      "origin": "কুড়িগ্রাম",
      "destination": "লালমনিরহাট",
      "arr": null,
      "dep": "19:30",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "PCPR": [
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "10:33",
      "dep": "10:35",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "415",
      "trainName": "লোকাল",
      "origin": "রমনাবাজার",
      "destination": "রংপুর",
      "arr": "13:22",
      "dep": "13:24",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "WLI": [
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "11:07",
      "dep": "11:09",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "415",
      "trainName": "লোকাল",
      "origin": "রমনাবাজার",
      "destination": "রংপুর",
      "arr": "12:48",
      "dep": "12:50",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "BALB": [
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "11:32",
      "dep": "11:34",
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "415",
      "trainName": "লোকাল",
      "origin": "রমনাবাজার",
      "destination": "রংপুর",
      "arr": "12:23",
      "dep": "12:25",
      "direction": "ডাউন",
      "isOperational": false
    }
  ],
  "RAMA": [
    {
      "trainNo": "422",
      "trainName": "লোকাল",
      "origin": "পার্বতীপুর জং",
      "destination": "রমনাবাজার",
      "arr": "11:50",
      "dep": null,
      "direction": "আপ",
      "isOperational": false
    },
    {
      "trainNo": "415",
      "trainName": "লোকাল",
      "origin": "রমনাবাজার",
      "destination": "রংপুর",
      "arr": null,
      "dep": "12:10",
      "direction": "ডাউন",
      "isOperational": false
    }
  ]
};
