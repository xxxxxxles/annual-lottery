export enum LotteryStatus {
    init = 0,
    ready = 1,
    running = 2,
    end = 3,
    revealing = 4,
}
export interface TargetType {
    grid: any[]
    helix: any[]
    table: any[]
    sphere: any[]
}

export interface DrawCountdown {
    remaining: number
    total: number
}
