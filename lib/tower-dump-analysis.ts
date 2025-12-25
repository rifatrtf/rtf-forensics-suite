// RTF Tower Dump Analysis Library
export interface TowerDumpRecord {
  id: string
  operator: "GP" | "Robi" | "BanglaLink" | "Teletalk"
  partyA: string
  partyB: string
  timestamp: Date
  duration: number
  callType: "Voice" | "SMS" | "Data"
  cellId?: string
  lac?: string
  imei?: string
}

export interface MutualConnection {
  partyA: string
  partyB: string
  operatorA: string
  operatorB: string
  aToB: number
  bToA: number
  total: number
  firstCall: Date
  lastCall: Date
  strength: number
}

export interface NetworkGroup {
  id: string
  size: number
  hub: string
  members: string[]
  internalCalls: number
  externalCalls: number
  isolationScore: number
}

export interface InterconnectionLink {
  from: string
  to: string
  fromOperator: string
  toOperator: string
  linkType: string
  connectionCount: number
  uniqueParties: number
  timePattern: string
  suspicionLevel: "Low" | "Medium" | "High"
}

export class TowerDumpAnalyzer {
  private operatorData: Record<string, TowerDumpRecord[]> = {
    GP: [],
    Robi: [],
    BanglaLink: [],
    Teletalk: [],
  }
  private mergedData: TowerDumpRecord[] = []

  loadOperatorData(operator: string, records: TowerDumpRecord[]) {
    this.operatorData[operator] = records
  }

  mergeAllData(): TowerDumpRecord[] {
    this.mergedData = Object.values(this.operatorData).flat()
    return this.mergedData
  }

  detectMutualConnections(minCalls = 3): MutualConnection[] {
    const connections: Record<string, number> = {}
    const callDetails: Record<string, { first: Date; last: Date }> = {}

    // Build connection map
    this.mergedData.forEach((record) => {
      const key = `${record.partyA}->${record.partyB}`
      const reverseKey = `${record.partyB}->${record.partyA}`

      connections[key] = (connections[key] || 0) + 1

      if (!callDetails[key]) {
        callDetails[key] = { first: record.timestamp, last: record.timestamp }
      } else {
        callDetails[key].last = record.timestamp
      }
    })

    // Find mutual connections
    const mutualPairs: MutualConnection[] = []
    const processed = new Set<string>()

    Object.keys(connections).forEach((key) => {
      const [a, b] = key.split("->")
      const reverseKey = `${b}->${a}`

      if (processed.has(key) || processed.has(reverseKey)) return

      const aToB = connections[key] || 0
      const bToA = connections[reverseKey] || 0

      if (aToB >= minCalls && bToA >= minCalls) {
        mutualPairs.push({
          partyA: a,
          partyB: b,
          operatorA: this.getOperator(a),
          operatorB: this.getOperator(b),
          aToB,
          bToA,
          total: aToB + bToA,
          firstCall: callDetails[key]?.first || new Date(),
          lastCall: callDetails[key]?.last || new Date(),
          strength: this.calculateStrength(aToB, bToA),
        })

        processed.add(key)
        processed.add(reverseKey)
      }
    })

    return mutualPairs.sort((a, b) => b.strength - a.strength)
  }

  identifyGroups(): NetworkGroup[] {
    const adjacencyMap: Record<string, Set<string>> = {}

    // Build adjacency list
    this.mergedData.forEach((record) => {
      if (!adjacencyMap[record.partyA]) adjacencyMap[record.partyA] = new Set()
      if (!adjacencyMap[record.partyB]) adjacencyMap[record.partyB] = new Set()

      adjacencyMap[record.partyA].add(record.partyB)
      adjacencyMap[record.partyB].add(record.partyA)
    })

    // Find groups using connected components
    const visited = new Set<string>()
    const groups: NetworkGroup[] = []

    const dfs = (node: string, group: Set<string>) => {
      visited.add(node)
      group.add(node)

      adjacencyMap[node]?.forEach((neighbor) => {
        if (!visited.has(neighbor)) {
          dfs(neighbor, group)
        }
      })
    }

    Object.keys(adjacencyMap).forEach((node) => {
      if (!visited.has(node)) {
        const group = new Set<string>()
        dfs(node, group)

        if (group.size > 2) {
          const members = Array.from(group)
          const hub = this.findHub(members, adjacencyMap)
          const stats = this.calculateGroupStats(members)

          groups.push({
            id: `group-${groups.length + 1}`,
            size: members.length,
            hub,
            members,
            internalCalls: stats.internal,
            externalCalls: stats.external,
            isolationScore: stats.isolation,
          })
        }
      }
    })

    return groups.sort((a, b) => b.size - a.size)
  }

  analyzeInterconnectionLinks(): InterconnectionLink[] {
    const links: Map<string, InterconnectionLink> = new Map()

    this.mergedData.forEach((record) => {
      const opA = this.getOperator(record.partyA)
      const opB = this.getOperator(record.partyB)

      if (opA !== opB) {
        const key = `${record.partyA}-${record.partyB}`

        if (!links.has(key)) {
          links.set(key, {
            from: record.partyA,
            to: record.partyB,
            fromOperator: opA,
            toOperator: opB,
            linkType: "Cross-Operator",
            connectionCount: 0,
            uniqueParties: 2,
            timePattern: this.detectTimePattern([record]),
            suspicionLevel: "Low",
          })
        }

        const link = links.get(key)!
        link.connectionCount++
        link.suspicionLevel = this.calculateSuspicionLevel(link.connectionCount)
      }
    })

    return Array.from(links.values()).sort((a, b) => b.connectionCount - a.connectionCount)
  }

  private getOperator(phoneNumber: string): string {
    const prefix = phoneNumber.substring(0, 3)
    const operatorMap: Record<string, string> = {
      "017": "GP",
      "013": "GP",
      "018": "Robi",
      "016": "Robi",
      "019": "BanglaLink",
      "014": "BanglaLink",
      "015": "Teletalk",
    }
    return operatorMap[prefix] || "Unknown"
  }

  private calculateStrength(aToB: number, bToA: number): number {
    return aToB + bToA + (aToB > 0 && bToA > 0 ? 10 : 0)
  }

  private findHub(members: string[], adjacencyMap: Record<string, Set<string>>): string {
    let maxConnections = 0
    let hub = members[0]

    members.forEach((member) => {
      const connections = adjacencyMap[member]?.size || 0
      if (connections > maxConnections) {
        maxConnections = connections
        hub = member
      }
    })

    return hub
  }

  private calculateGroupStats(members: string[]): {
    internal: number
    external: number
    isolation: number
  } {
    const memberSet = new Set(members)
    let internal = 0
    let external = 0

    this.mergedData.forEach((record) => {
      const aInGroup = memberSet.has(record.partyA)
      const bInGroup = memberSet.has(record.partyB)

      if (aInGroup && bInGroup) {
        internal++
      } else if (aInGroup || bInGroup) {
        external++
      }
    })

    const total = internal + external
    const isolation = total > 0 ? (internal / total) * 100 : 0

    return { internal, external, isolation }
  }

  private detectTimePattern(records: TowerDumpRecord[]): string {
    if (records.length === 0) return "Unknown"

    const hours = records.map((r) => r.timestamp.getHours())
    const avgHour = hours.reduce((a, b) => a + b, 0) / hours.length

    if (avgHour >= 6 && avgHour < 12) return "Morning"
    if (avgHour >= 12 && avgHour < 18) return "Afternoon"
    if (avgHour >= 18 && avgHour < 22) return "Evening"
    return "Night"
  }

  private calculateSuspicionLevel(count: number): "Low" | "Medium" | "High" {
    if (count < 5) return "Low"
    if (count < 20) return "Medium"
    return "High"
  }
}

export function parseTowerDumpFile(fileContent: string, operator: string): TowerDumpRecord[] {
  const lines = fileContent.split("\n").filter((line) => line.trim())
  const records: TowerDumpRecord[] = []

  // Skip header
  for (let i = 1; i < lines.length; i++) {
    const parts = lines[i].split(",").map((p) => p.trim())

    if (parts.length >= 4) {
      records.push({
        id: `${operator}-${i}`,
        operator: operator as any,
        partyA: parts[0],
        partyB: parts[1],
        timestamp: new Date(parts[2]),
        duration: Number.parseInt(parts[3]) || 0,
        callType: (parts[4] as any) || "Voice",
        cellId: parts[5],
        lac: parts[6],
        imei: parts[7],
      })
    }
  }

  return records
}
