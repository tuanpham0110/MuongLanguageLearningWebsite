export const PAGE_SIZE = 12;

export const headword = (entry, dir) => (dir === 'vi' ? entry.meaning : entry.text);

export const initialLetter = (text) =>
    (
        String(text ?? '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '')
            .normalize('NFC')
            .match(/\p{L}/u)?.[0] ?? '#'
    ).toLocaleUpperCase('vi');

export const byHeadword = (dir) => (a, b) => headword(a, dir).localeCompare(headword(b, dir), 'vi');

export function letterMarks(entries, dir) {
    const marks = [];
    entries.forEach((item, index) => {
        const letter = initialLetter(headword(item, dir));
        if (marks.at(-1)?.letter !== letter) marks.push({ letter, offset: index });
    });
    return marks;
}

const plain = (text) =>
    String(text ?? '')
        .normalize('NFC')
        .toLowerCase()
        .trim();

export function homographs(entries, dir) {
    const words = entries.map((item) => plain(headword(item, dir)));
    let parent = null;
    return entries.map((item, index) => {
        const word = words[index];
        const repeated = words.filter((other) => other === word).length > 1;
        const sub = item.type === 'word' && !!parent && word.startsWith(`${parent} `);
        if (!sub) parent = item.type === 'word' ? word : null;
        const meaningNo = repeated ? words.slice(0, index + 1).filter((other) => other === word).length : 0;
        return { entry: item, sub, meaningNo };
    });
}

export const variantNote = (entry) => entry.note?.match(/^Nguồn còn ghi là “(.+)”\.$/)?.[1] ?? null;

export const entryTopic = (entry) => (entry.type === 'sentence' ? 'Câu mẫu' : entry.topic);
