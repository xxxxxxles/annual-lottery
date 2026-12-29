import type { IPrizeConfig } from '@/types/storeType'
import { defineStore } from 'pinia'
import { createDefaultPrizes } from './data'

export const usePrizeConfig = defineStore('prize', {
    state() {
        const prizeList = createDefaultPrizes()
        return {
            prizeConfig: {
                prizeList,
                currentPrize: prizeList[0],
                temporaryPrize: {
                    id: '',
                    name: '',
                    sort: 0,
                    isAll: false,
                    count: 1,
                    isUsedCount: 0,
                    picture: {
                        id: '-1',
                        name: '',
                        url: '',
                    },
                    separateCount: {
                        enable: true,
                        countList: [],
                    },
                    desc: '',
                    isShow: false,
                    isUsed: false,
                    frequency: 1,
                } as IPrizeConfig,
            },
        }
    },
    getters: {
    // 获取全部配置
        getPrizeConfigAll(state) {
            return state.prizeConfig
        },
        // 获取奖品列表
        getPrizeConfig(state) {
            return state.prizeConfig.prizeList
        },
        // 根据id获取配置
        getPrizeConfigById(state) {
            return (id: number | string) => {
                return state.prizeConfig.prizeList.find(item => item.id === id)
            }
        },
        // 获取当前奖项
        getCurrentPrize(state) {
            return state.prizeConfig.currentPrize
        },
        // 获取临时的奖项
        getTemporaryPrize(state) {
            return state.prizeConfig.temporaryPrize
        },

    },
    actions: {
    // 设置奖项
        setPrizeConfig(prizeList: IPrizeConfig[]) {
            this.prizeConfig.prizeList = prizeList
        },
        // 添加奖项
        addPrizeConfig(prizeConfigItem: IPrizeConfig) {
            this.prizeConfig.prizeList.push(prizeConfigItem)
        },
        // 删除奖项
        deletePrizeConfig(prizeConfigItemId: number | string) {
            this.prizeConfig.prizeList = this.prizeConfig.prizeList.filter(item => item.id !== prizeConfigItemId)
        },
        // 更新奖项数据
        updatePrizeConfig(prizeConfigItem: IPrizeConfig) {
            const prizeListLength = this.prizeConfig.prizeList.length
            if (prizeConfigItem.isUsed && prizeListLength) {
                for (let i = 0; i < prizeListLength; i++) {
                    if (!this.prizeConfig.prizeList[i].isUsed) {
                        this.setCurrentPrize(this.prizeConfig.prizeList[i])
                        break
                    }
                }
            }
            else {
                return
            }
            this.resetTemporaryPrize()
        },
        // 删除全部奖项
        deleteAllPrizeConfig() {
            this.prizeConfig.prizeList = [] as IPrizeConfig[]
        },
        // 设置当前奖项
        setCurrentPrize(prizeConfigItem: IPrizeConfig) {
            this.prizeConfig.currentPrize = prizeConfigItem
        },
        // 设置临时奖项
        setTemporaryPrize(prizeItem: IPrizeConfig) {
            if (prizeItem.isShow === false) {
                for (let i = 0; i < this.prizeConfig.prizeList.length; i++) {
                    if (this.prizeConfig.prizeList[i].isUsed === false) {
                        this.setCurrentPrize(this.prizeConfig.prizeList[i])

                        break
                    }
                }
                this.resetTemporaryPrize()

                return
            }

            this.prizeConfig.temporaryPrize = prizeItem
        },
        // 重置临时奖项
        resetTemporaryPrize() {
            this.prizeConfig.temporaryPrize = {
                id: '',
                name: '',
                sort: 0,
                isAll: false,
                count: 1,
                isUsedCount: 0,
                picture: {
                    id: '-1',
                    name: '',
                    url: '',
                },
                separateCount: {
                    enable: true,
                    countList: [],
                },
                desc: '',
                isShow: false,
                isUsed: false,
                frequency: 1,
            } as IPrizeConfig
        },
        // 重置所有配置
        resetDefault() {
            const prizeList = createDefaultPrizes()
            this.prizeConfig = {
                prizeList,
                currentPrize: prizeList[0],
                temporaryPrize: {
                    id: '',
                    name: '',
                    sort: 0,
                    isAll: false,
                    count: 1,
                    isUsedCount: 0,
                    picture: {
                        id: '-1',
                        name: '',
                        url: '',
                    },
                    separateCount: {
                        enable: true,
                        countList: [],
                    },
                    desc: '',
                    isShow: false,
                    isUsed: false,
                    frequency: 1,
                } as IPrizeConfig,
            }
        },
    },
    persist: {
        enabled: true,
        strategies: [
            {
                // 如果要存储在localStorage中
                storage: localStorage,
                key: 'prizeConfig',
            },
        ],
    },
})

export function migrateLegacyDefaultPrizes() {
    const raw = localStorage.getItem('prizeConfig')
    if (!raw) {
        return
    }
    try {
        const saved = JSON.parse(raw)
        const config = saved?.prizeConfig
        const legacy = [
            ['001', '三等奖', 3], ['002', '二等奖', 2], ['003', '一等奖', 1],
            ['004', '超级大奖', 1], ['005', '特别奖', 1],
        ] as const
        if (!Array.isArray(config?.prizeList)) {
            return
        }
        const defaults = createDefaultPrizes()
        const matchesLegacy = config.prizeList.length === legacy.length && !config.temporaryPrize?.isShow
            && legacy.every(([id, name, count], index) => {
                const prize = config.prizeList[index]
                return prize?.id === id && prize.name === name && prize.desc === name
                    && prize.count === count && prize.isUsedCount === 0 && !prize.isUsed && prize.isShow
                    && !prize.isAll && !prize.separateCount?.countList?.length
            })
        if (matchesLegacy) {
            config.prizeList = defaults
            config.currentPrize = defaults[0]
        }
        else {
            let changed = false
            for (const prize of config.prizeList) {
                const wasAppleWatch = prize.id === '002' && prize.desc === 'Apple Watch'
                const preset = defaults.find(item => item.id === prize.id && (item.desc === prize.desc || wasAppleWatch))
                if (preset && wasAppleWatch) {
                    prize.desc = preset.desc
                    prize.picture = preset.picture
                    changed = true
                }
                if (preset?.id === '002' && prize.count === 1 && !prize.isUsed && prize.isUsedCount === 0) {
                    prize.count = preset.count
                    changed = true
                }
                if (preset && (!prize.picture?.url || prize.picture.id === preset.picture.id) && prize.picture?.url !== preset.picture.url) {
                    prize.picture = preset.picture
                    changed = true
                }
            }
            if (!changed) {
                return
            }
            const current = config.prizeList.find((prize: IPrizeConfig) => prize.id === config.currentPrize?.id)
            if (current) {
                config.currentPrize = current
            }
        }
        localStorage.setItem('prizeConfig', JSON.stringify(saved))
    }
    catch {
        // Ignore unusable saved data here.
    }
}
