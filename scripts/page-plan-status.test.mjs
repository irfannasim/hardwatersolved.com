import { describe, expect, it } from 'vitest';
import { checkPagePlan } from './page-plan-status.mjs';

const pub = new Set(['page-a', 'page-b', 'page-c']);
const plan = (progress, lines) => `# Plan\n\n**Progress: ${progress}.**\n\n${lines.join('\n')}\n`;

describe('checkPagePlan', () => {
    it('accepts a consistent plan', () => {
        const r = checkPagePlan(
            plan('1 of 2 done (1 open)', [
                '- [x] P001 | page-a | diagnosis | 1 | done abc1234 2026-12-04',
                '- [ ] P002 | page-b | diagnosis | 1',
                '- [~] P003 | page-c | blocked | 2',
            ]),
            pub,
        );
        expect(r.errors).toEqual([]);
        expect(r.next).toEqual(['P002 page-b']);
    });

    it('rejects duplicate IDs and slugs', () => {
        const r = checkPagePlan(
            plan('0 of 3 done (3 open)', [
                '- [ ] P001 | page-a | x | 1',
                '- [ ] P001 | page-b | x | 1',
                '- [ ] P002 | page-a | x | 1',
            ]),
            pub,
        );
        expect(r.errors.some((e) => e.startsWith('duplicate ID P001'))).toBe(true);
        expect(r.errors.some((e) => e.startsWith('duplicate slug "page-a"'))).toBe(true);
    });

    it('requires a hash and date on ticked items', () => {
        const r = checkPagePlan(plan('1 of 1 done (0 open)', ['- [x] P001 | page-a | x | 1 | done']), pub);
        expect(r.errors).toEqual(['P001 page-a: done items must end with "done <commit hash> <YYYY-MM-DD>"']);
    });

    it('rejects unpublished slugs and a stale progress line', () => {
        const r = checkPagePlan(plan('0 of 2 done (2 open)', ['- [ ] P001 | not-a-page | x | 1']), pub);
        expect(r.errors).toContain('P001 not-a-page: no published article with this slug');
        expect(r.errors.some((e) => e.startsWith('Progress line says 0 of 2'))).toBe(true);
    });
});
