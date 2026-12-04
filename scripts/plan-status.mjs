// Reports and checks the master article plan (__content_+_seo/plan/master-article-plan.md).
//
// Usage: npm run plan:status
//
// Item lines look like:  - [ ] 009 | slug | title | ...           (open)
//                        - [x] 001 | slug | ... | done <hash> <date>  (done)
//                        - [~] 030 | slug | ...                     (on hold)
//
// Fails (exit 1) when:
//  - two items share an ID or a slug
//  - an item marked done has no published article in content/blog/
//  - an item marked done lacks "done <commit hash> <YYYY-MM-DD>"
//  - a planned (open or on-hold) slug already exists as a published article
//  - the "Progress: X of N done" line does not match the counts
// Also checks __content_+_seo/plan/page-improvement-plan.md (see page-plan-status.mjs).
// Not part of the production build.

import fs from 'node:fs';
import path from 'node:path';
import { checkPagePlan } from './page-plan-status.mjs';

const ROOT = process.cwd();
const PLAN = path.join(ROOT, '__content_+_seo', 'plan', 'master-article-plan.md');
const BLOG = path.join(ROOT, 'content', 'blog');

const text = fs.readFileSync(PLAN, 'utf8').replace(/\r\n/g, '\n');

const published = new Set();
for (const dir of fs.readdirSync(BLOG, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    for (const f of fs.readdirSync(path.join(BLOG, dir.name))) {
        if (f.endsWith('.md')) published.add(f.slice(0, -3));
    }
}

const ITEM = /^- \[( |x|~)\] (\d{3}) \| ([^|]+?) \|(.*)$/;
const items = [];
for (const [i, line] of text.split('\n').entries()) {
    const m = line.match(ITEM);
    if (m) items.push({ mark: m[1], id: m[2], slug: m[3].trim(), rest: m[4], line: i + 1 });
}

const errors = [];
const warnings = [];

const seenId = new Map();
const seenSlug = new Map();
for (const it of items) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(it.slug)) errors.push(`line ${it.line}: "${it.slug}" is not a valid slug`);
    if (seenId.has(it.id)) errors.push(`duplicate ID ${it.id} (lines ${seenId.get(it.id)} and ${it.line})`);
    else seenId.set(it.id, it.line);
    if (seenSlug.has(it.slug)) errors.push(`duplicate slug "${it.slug}" (lines ${seenSlug.get(it.slug)} and ${it.line})`);
    else seenSlug.set(it.slug, it.line);
}

const done = items.filter((i) => i.mark === 'x');
const open = items.filter((i) => i.mark === ' ');
const hold = items.filter((i) => i.mark === '~');

for (const it of done) {
    if (!published.has(it.slug)) errors.push(`${it.id} ${it.slug}: marked done but no article exists in content/blog/`);
    if (!/done [0-9a-f]{7,40} \d{4}-\d{2}-\d{2}\s*$/.test(it.rest)) {
        errors.push(`${it.id} ${it.slug}: done items must end with "done <commit hash> <YYYY-MM-DD>"`);
    }
}
for (const it of [...open, ...hold]) {
    if (published.has(it.slug)) {
        errors.push(`${it.id} ${it.slug}: already published but not ticked (tick it, or this is a duplicate)`);
    }
}

const planned = done.length + open.length;
const prog = text.match(/\*\*Progress: (\d+) of (\d+) done \((\d+) open\)\. On hold: (\d+)\./);
if (!prog) {
    errors.push('Progress line not found ("**Progress: X of N done (Y open). On hold: Z.")');
} else {
    const [, d, n, o, h] = prog.map(Number);
    if (d !== done.length || n !== planned || o !== open.length || h !== hold.length) {
        errors.push(
            `Progress line says ${d} of ${n} done (${o} open), on hold ${h}; ` +
                `actual ${done.length} of ${planned} done (${open.length} open), on hold ${hold.length}. Update it.`,
        );
    }
}

const next = open.slice(0, 10).map((i) => `${i.id} ${i.slug}`);
if (open.length === 0) warnings.push('no open items left: plan the next batch before writing');

console.log(`plan:status  ${path.relative(ROOT, PLAN)}`);
console.log(`  done ${done.length} | open ${open.length} | on hold ${hold.length} | planned ${planned}`);
if (next.length) console.log(`  next up: ${next.join(', ')}`);
for (const w of warnings) console.log(`  WARN  ${w}`);
for (const e of errors) console.log(`  ERROR ${e}`);

const PAGE_PLAN = path.join(ROOT, '__content_+_seo', 'plan', 'page-improvement-plan.md');
if (fs.existsSync(PAGE_PLAN)) {
    const pp = checkPagePlan(fs.readFileSync(PAGE_PLAN, 'utf8'), published);
    console.log(`plan:status  ${path.relative(ROOT, PAGE_PLAN)}`);
    console.log(`  done ${pp.done.length} | open ${pp.open.length} | on hold ${pp.hold.length}`);
    if (pp.next.length) console.log(`  next up: ${pp.next.join(', ')}`);
    for (const e of pp.errors) console.log(`  ERROR ${e}`);
    errors.push(...pp.errors);
}
if (errors.length) {
    console.log(`plan:status FAILED (${errors.length} error${errors.length === 1 ? '' : 's'})`);
    process.exit(1);
}
console.log('plan:status OK');
