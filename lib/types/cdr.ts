// CDR Analysis Types

export interface CDRRecord {
  timestamp: string
  caller: string
  receiver: string
  duration: number
  type: string
  lac?: string
  ci?: string
  imei?: string
}

export interface BPartyStats {
  number: string
  callCount: number
  totalDuration: number
  firstCall: string
  lastCall: string
}

export interface CDRStatistics {
  totalCalls: number
  uniqueCallers: Set<string>
  uniqueReceivers: Set<string>
  callTypes: Record<string, number>
  dateRange: {
    min: string | null
    max: string | null
  }
  bParties: Record<string, BPartyStats>
  topBParties: BPartyStats[]
  totalDuration: number
}

export interface CDRAnalysisResult {
  calls: CDRRecord[]
  stats: CDRStatistics
  aPartyNumber: string | null
  imeiNumbers: Set<string>
  btsLocations: Record<string, BTSLocation>
  hourlyDistribution: number[]
  dailyDistribution: Record<string, number>
}

export interface BTSLocation {
  lac: string
  ci: string
  callCount: number
}

export interface FieldMapping {
  [key: string]: string
}

export const STANDARD_FIELDS = {
  timestamp: {
    displayName: "কলের তারিখ/সময়",
    possibleMatches: ["StartTime", "Timestamp", "CallDate", "Date", "START", "start_time", "time", "call_time"],
  },
  caller: {
    displayName: "কলার নম্বর (A-Party)",
    possibleMatches: ["AParty", "Caller", "CallingNumber", "ORIG_NUM", "From", "Source", "Calling_Party"],
  },
  receiver: {
    displayName: "রিসিভার নম্বর (B-Party)",
    possibleMatches: ["BParty", "Receiver", "CalledNumber", "TERM_NUM", "To", "Destination", "Called_Party"],
  },
  duration: {
    displayName: "কল দৈর্ঘ্য (সেকেন্ড)",
    possibleMatches: ["Duration", "CallDuration", "CALLDURATION", "DURATION", "Call_Length", "call_duration"],
  },
  type: {
    displayName: "কলের ধরন",
    possibleMatches: ["CallType", "Type", "USAGETYPE", "CALL_TYPE", "ServiceType", "call_type"],
  },
  lac: {
    displayName: "লোকেশন এরিয়া কোড (LAC)",
    possibleMatches: ["LAC", "LocationAreaCode", "LACSTARTA", "LAC_ID", "lac"],
  },
  ci: {
    displayName: "সেল আইডি (CI)",
    possibleMatches: ["CI", "CellID", "CISTARTA", "CELL_ID", "cell_id"],
  },
  imei: {
    displayName: "ডিভাইস আইডি (IMEI)",
    possibleMatches: ["IMEI", "DeviceID", "IMEI_NUMBER", "imei"],
  },
} as const
