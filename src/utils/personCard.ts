import type { IPersonConfig } from '@/types/storeType'

export function setPersonDetails(element: HTMLElement, person: IPersonConfig) {
    element.replaceChildren(person.department || '', document.createElement('br'), person.identity || '')
}

export function personAvatarUrl(avatar: unknown): string | undefined {
    if (typeof avatar !== 'string' || !avatar) {
        return undefined
    }
    if (/^data:image\/(?:png|jpeg|gif|webp);base64,/i.test(avatar)) {
        return avatar
    }
    if (import.meta.env.MODE !== 'pages' && /^https?:\/\//i.test(avatar)) {
        return avatar
    }
}
