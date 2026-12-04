// Checks the page improvement plan (__content_+_seo/plan/page-improvement-plan.md).
// Run as part of `npm run plan:status` (scripts/plan-status.mjs imports it).
//
// Item lines look like:  - [ ] P001 | slug | diagnosis | batch
//                        - [x] P001 | slug | ... | done <hash> <date>
//                        - [~] P001 | slug | ... (on hold)
//
// Errors when:
//  - two items share an ID or a slug
//  - a slug is not a published article (this plan only improves existing pages)
//  - an item marked done lacks "done <commit hash> <YYYY-MM-DD>"
//  - the "Progress: X of N done (Y open)." line does not match the counts

const ITEM = /^- \[( |x|~)\] (P\d{3}) \| ([^|]+?) \|(.*)$/;

export function checkPagePlan(text, published) {
    const items = [];
    for (const [i, line] of text.replace(/\r\n/g, '\n').split('\n').entries()) {
        const m = line.match(ITEM);
        if (m) items.push({ mark: m[1], id: m[2], slug: m[3].trim(), rest: m[4], line: i + 1 });
    }
    const errors = [];
    const seenId = new Map();
    const seenSlug = new Map();
    for (const it of items) {
        if (seenId.has(it.id)) errors.push(`duplicate ID ${it.id} (lines ${seenId.get(it.id)} and ${it.line})`);
        else seenId.set(it.id, it.line);
        if (seenSlug.has(it.slug)) errors.push(`duplicate slug "${it.slug}" (lines ${seenSlug.get(it.slug)} and ${it.line})`);
        else seenSlug.set(it.slug, it.line);
        if (!published.has(it.slug)) errors.push(`${it.id} ${it.slug}: no published article with this slug`);
    }
    const done = items.filter((i) => i.mark === 'x');
    const open = items.filter((i) => i.mark === ' ');
    const hold = items.filter((i) => i.mark === '~');
    for (const it of done) {
        if (!/done [0-9a-f]{7,40} \d{4}-\d{2}-\d{2}\s*$/.test(it.rest)) {
            errors.push(`${it.id} ${it.slug}: done items must end with "done <commit hash> <YYYY-MM-DD>"`);
        }
    }
    const planned = done.length + open.length;
    const prog = text.match(/\*\*Progress: (\d+) of (\d+) done \((\d+) open\)\./);
    if (!prog) {
        errors.push('Progress line not found ("**Progress: X of N done (Y open).")');
    } else {
        const [, d, n, o] = prog.map(Number);
        if (d !== done.length || n !== planned || o !== open.length) {
            errors.push(
                `Progress line says ${d} of ${n} done (${o} open); ` +
                    `actual ${done.length} of ${planned} done (${open.length} open). Update it.`,
            );
        }
    }
    if (items.length === 0) errors.push('no items found');
    return { items, done, open, hold, errors, next: open.slice(0, 5).map((i) => `${i.id} ${i.slug}`) };
}
