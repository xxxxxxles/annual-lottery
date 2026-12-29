import type { IPersonConfig, IPrizeConfig } from '@/types/storeType'
import samsoniteLuggageImage from '@/assets/images/prizes/samsonite-luggage.webp'
import macbookNeoImage from '@/assets/images/prizes/macbook-neo.webp'
import redEnvelopeImage from '@/assets/images/prizes/red-envelope.webp'

const originUrl = 'https://to2026.xyz'
const eventNames = [
    '王长军 John',
    '廖珩 Charlie',
    '郭良云 Cynthia',
    '尹萌萌 Monica',
    '王冰冰 Sammi',
    '王建平',
    '王天珂',
    '黄微曦 Cici',
    '卢丽芳 Dolores',
    '侯娜 Winnie',
    '朱贺 Kris',
    '陈婧 Alicia',
    '杨惠甯 Serene',
    '冯炳顺 Ethan',
    '臧佳鼎 Jayden',
    '马宁 David',
    '杨润生',
    '徐霁 Jack',
    '何美玲 Michelle',
    '刘庆涛 Hank',
    '黄欣萍 Cyndia',
    '李思雨 Kelsey',
    '王亮 Hillel',
    '傅蔚炯',
    '刘启 Zac',
    '汪雅竹 Constance',
    '程智盈',
    '石文博 Stevie',
    '刘恺河 Chris',
    '潘日达 Max',
    '刘钰 Laurel',
    '范志铭 Felix',
    '林国新 Glen',
    '吴妍妍 Michelle',
    '曲玲玉 Lynne',
    '黄颖 Penny',
    '吴征敏 Leo',
    '许添升 Dansen',
    '杨铭炜 Theresa',
    '张娟',
    '黄骏逸',
    '郑政佳 Jack',
    '许燕琪',
    '钱亚敏',
    '姜涓 Jane',
    '高瑞泽 Rachel',
    '董小云 Ivy',
    '范卓然 Joanne',
    '邱晓雯',
    '曲英英 Nicole',
    '吴友棋',
    '张隽 Claire',
    '马正祖',
    '姜静 Jamie',
    '林楚惠 Fion',
    '刘增辉 Leo',
]

export const defaultPersonList: Omit<IPersonConfig, 'uuid'>[] = eventNames.map((name, index) => ({
    id: index,
    uid: '',
    name,
    department: '',
    identity: '',
    avatar: '',
    x: 0,
    y: 0,
    isWin: false,
    createTime: '',
    updateTime: '',
    prizeName: [],
    prizeTime: [],
    prizeId: [],
}))

export const defaultMusicList = [
    {
        id: `Geoff Knorr - China (The Industrial Era).ogg${new Date().getTime().toString()}`,
        name: 'Geoff Knorr - China (The Industrial Era).ogg',
        url: `${originUrl}/resource/audio/Geoff Knorr - China (The Industrial Era).ogg`,
    },
    {
        id: `Geoff Knorr&Phill Boucher - China (The Atomic Era).ogg${new Date().getTime().toString()}`,
        name: 'Geoff Knorr&Phill Boucher - China (The Atomic Era).ogg',
        url: `${originUrl}/resource/audio/Geoff Knorr&Phill Boucher - China (The Atomic Era).ogg`,
    },
    {
        id: `Radetzky March.mp3${new Date().getTime().toString()}`,
        name: 'Radetzky March.mp3',
        url: `${originUrl}/resource/audio/Radetzky March.mp3`,
    },
    {
        id: `Shanghai.mp3${new Date().getTime().toString()}`,
        name: 'Shanghai.mp3',
        url: `${originUrl}/resource/audio/Shanghai.mp3`,
    },
    {
        id: `Waltz No.2.mp3${new Date().getTime().toString()}`,
        name: 'Waltz No.2.mp3',
        url: `${originUrl}/resource/audio/Waltz No.2.mp3`,
    },
    {
        id: `WildChinaTheme.mp3${new Date().getTime().toString()}`,
        name: 'WildChinaTheme.mp3',
        url: `${originUrl}/resource/audio/WildChinaTheme.mp3`,
    },
    {
        id: `边程&房东的猫 - 美好事物-再遇少年.ogg${new Date().getTime().toString()}`,
        name: '边程&房东的猫 - 美好事物-再遇少年.ogg',
        url: `${originUrl}/resource/audio/边程&房东的猫 - 美好事物-再遇少年.ogg`,
    },
    {
        id: `大乔小乔 - 相见难别亦难.ogg${new Date().getTime().toString()}`,
        name: '大乔小乔 - 相见难别亦难.ogg',
        url: `${originUrl}/resource/audio/大乔小乔 - 相见难别亦难.ogg`,
    },
    {
        id: `你要跳舞吗-新裤子.mp3${new Date().getTime().toString()}`,
        name: '你要跳舞吗-新裤子.mp3',
        url: `${originUrl}/resource/audio/你要跳舞吗-新裤子.mp3`,
    },
    {
        id: `生命-声音玩具.mp3${new Date().getTime().toString()}`,
        name: '生命-声音玩具.mp3',
        url: `${originUrl}/resource/audio/生命-声音玩具.mp3`,
    },
    {
        id: `与非门 - Happy New Year.ogg${new Date().getTime().toString()}`,
        name: '与非门 - Happy New Year.ogg',
        url: `${originUrl}/resource/audio/与非门 - Happy New Year.ogg`,
    },

]

export function createDefaultPrizes(): IPrizeConfig[] {
    return [
        { id: '001', name: '三等奖', desc: '红包', count: 6, sort: 1, image: redEnvelopeImage },
        { id: '002', name: '二等奖', desc: 'Samsonite 行李箱', count: 1, sort: 2, image: samsoniteLuggageImage },
        { id: '003', name: '一等奖', desc: 'MacBook Neo', count: 1, sort: 3, image: macbookNeoImage },
    ].map(({ image, ...prize }) => ({
        ...prize,
        isAll: false,
        isUsedCount: 0,
        picture: { id: `event-prize-${prize.id}`, name: prize.desc, url: image },
        separateCount: { enable: false, countList: [] },
        isShow: true,
        isUsed: false,
        frequency: 1,
    }))
}

export const defaultTemporaryPrize = <IPrizeConfig>{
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
}

export const defaultImageList = [
    {
        id: '0',
        name: '一等奖',
        url: `${originUrl}/resource/image/image1.png`,
    },
    {
        id: '1',
        name: '二等奖',
        url: `${originUrl}/resource/image/image2.png`,
    },
    {
        id: '2',
        name: '三等奖',
        url: `${originUrl}/resource/image/image3.png`,
    },
    {
        id: '3',
        name: '超级奖',
        url: `${originUrl}/resource/image/image4.png`,
    },
    {
        id: '4',
        name: '特别奖',
        url: `${originUrl}/resource/image/image5.png`,
    },
]
const previousPatternList = [21, 38, 55, 54, 53, 70, 87, 88, 89, 23, 40, 57, 74, 91, 92, 76, 59, 42, 25, 24, 27, 28, 29, 46, 63, 62, 61, 78, 95, 96, 97, 20, 19, 31, 48, 66, 67, 84, 101, 100, 32, 33, 93, 65, 82, 99]

// Each character maps to one card in the 17-column settings grid.
const yearPattern = [
    '                 ',
    ' ### ### ### ### ',
    '   # # #   #   # ',
    ' ### # # ###   # ',
    ' #   # # #    #  ',
    ' ### ### ### #   ',
    '                 ',
]

export const defaultPatternList = yearPattern
    .join('')
    .split('')
    .flatMap((cell, index) => cell === '#' ? [index + 1] : [])

export function isPreviousDefaultPattern(pattern: unknown): boolean {
    return Array.isArray(pattern) && pattern.length === previousPatternList.length
        && previousPatternList.every(cell => pattern.includes(cell))
}


export const defaultServerHostList = [
    {
        id: 'default',
        name: '默认服务器',
        value: 'default',
        host: 'https://to2026.xyz:8080',
    },
    {
        id: 'local',
        name: '本地服务器',
        value: 'local',
        host: 'http://127.0.0.1:8080',
    },
    {
        id: 'custom',
        name: '自定义服务器',
        value: 'custom',
        host: '',
    },
]
