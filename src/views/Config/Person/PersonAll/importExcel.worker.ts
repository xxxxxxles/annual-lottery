import * as XLSX from 'xlsx'
import { addOtherInfo } from '@/utils'
import { personColumns } from './personSpreadsheet'

globalThis.onmessage = ({ data }: MessageEvent<ArrayBuffer>) => {
    try {
        const workbook = XLSX.read(data, { type: 'array' })
        const sheet = workbook.Sheets[workbook.SheetNames[0]]
        const [headers = [], ...rows] = XLSX.utils.sheet_to_json<string[]>(sheet, {
            header: 1,
            raw: false,
            blankrows: false,
        })
        const columnIndex = (aliases: string[]) => headers.findIndex(header => aliases.some(
            alias => header?.trim().toLowerCase() === alias.toLowerCase(),
        ))
        const uid = columnIndex(personColumns.uid)
        const name = columnIndex(personColumns.name)
        const department = columnIndex(personColumns.department)
        const identity = columnIndex(personColumns.identity)
        const avatar = columnIndex(personColumns.avatar)
        const people = rows.map(row => ({
            uid: row[uid]?.trim() || '',
            name: row[name]?.trim() || '',
            department: row[department]?.trim() || '',
            identity: row[identity]?.trim() || '',
            avatar: row[avatar]?.trim() || '',
        })).filter(person => person.name)
        if (!people.length) {
            globalThis.postMessage({ type: 'error' })
            return
        }
        globalThis.postMessage({ type: 'done', data: addOtherInfo(people) })
    }
    catch {
        globalThis.postMessage({ type: 'error' })
    }
}
