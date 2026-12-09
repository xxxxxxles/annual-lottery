export const defaultCardPalette = {
    cardColor: '#91304e',
    luckyCardColor: '#a63349',
    patternColor: '#712735',
    textColor: '#f7d88c',
}

const previousCardPalette: typeof defaultCardPalette = {
    cardColor: '#519e9c',
    luckyCardColor: '#e4b668',
    patternColor: '#4a8585',
    textColor: '#fff0ce',
}

export function migrateCardPalette(theme: Partial<typeof defaultCardPalette>) {
    for (const key of Object.keys(defaultCardPalette) as (keyof typeof defaultCardPalette)[]) {
        if (theme[key]?.toLowerCase() === previousCardPalette[key]) {
            theme[key] = defaultCardPalette[key]
        }
    }
}
