export function toCsv<T extends Record<string, unknown>>(rows: readonly T[]): string {
    if (rows.length === 0) return '';
    const headers = Object.keys(rows[0]);
    const esc = (v: unknown) => `"${String(v ?? '').replaceAll('"', '""')}"`;
    const lines = [
        headers.join(','),
        ...rows.map((r) => headers.map((h) => esc(r[h])).join(',')),
    ];
    return lines.join('\n');
}

export function parseCsv(csvText: string): string[][] {
    return csvText
        .trim()
        .split(/\r?\n/)
        .filter(Boolean)
        .map((line) =>
            line
                .split(',')
                .map((cell) => cell.replace(/^"|"$/g, '').replaceAll('""', '"')),
        );
}