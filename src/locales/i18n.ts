// i18n配置
import { watchEffect } from 'vue'
import { createI18n } from 'vue-i18n'
import en from './en'
import zhCn from './zhCn'

export type Language = 'en' | 'zhCn'

export const languageList = [
    {
        key: 'zhCn',
        name: '中文',
        flag: 'zh-cn',
    },
    {
        key: 'en',
        name: 'English',
        flag: 'en-us',
    },
]
export const defaultLanguage: Language = 'zhCn'
export const languagePreferenceKey = 'annualLottery.language'
const savedLanguage = localStorage.getItem(languagePreferenceKey)

const i18n = createI18n({
    locale: savedLanguage === 'en' ? 'en' : defaultLanguage,
    legacy: false,
    messages: {
        zhCn,
        en,
    },
})

watchEffect(() => {
    document.documentElement.lang = i18n.global.locale.value === 'en' ? 'en' : 'zh-CN'
})

export default i18n
