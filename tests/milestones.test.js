import { describe, it, expect } from 'vitest';
import { healthMilestones } from '../app/js/data/milestones.js';
import de from '../app/js/i18n/locales/de.js';
import en from '../app/js/i18n/locales/en.js';

const validAreas = ['heart', 'blood', 'lung', 'mind'];

describe('Milestones Data Integrity', () => {
  it('should have 18 milestones', () => {
    expect(healthMilestones.length).toBe(18);
  });

  it('should have all required fields for each milestone', () => {
    healthMilestones.forEach(milestone => {
      expect(typeof milestone.id).toBe('string');
      expect(milestone.id.length).toBeGreaterThan(0);
      expect(milestone.days).toBeGreaterThan(0);
      expect(milestone.icon.length).toBeGreaterThanOrEqual(1);
      expect(milestone.source.trim().length).toBeGreaterThan(0);
      expect(milestone.title.trim().length).toBeGreaterThan(0);
      expect(milestone.description.trim().length).toBeGreaterThan(0);
      expect(milestone.detailedInfo.trim().length).toBeGreaterThan(0);
    });
  });

  it('should have unique ids', () => {
    const ids = healthMilestones.map(m => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('should have milestones sorted by days (ties allowed)', () => {
    for (let i = 1; i < healthMilestones.length; i++) {
      expect(healthMilestones[i].days).toBeGreaterThanOrEqual(healthMilestones[i - 1].days);
    }
  });

  it('should start each span at or before the point it counts as reached', () => {
    healthMilestones.forEach(milestone => {
      expect(milestone.from).toBeGreaterThanOrEqual(0);
      expect(milestone.from).toBeLessThanOrEqual(milestone.days);
    });
  });

  it('should use only valid body areas', () => {
    healthMilestones.forEach(milestone => {
      expect(validAreas).toContain(milestone.area);
    });
  });

  it('should have descriptions shorter than detailed info', () => {
    healthMilestones.forEach(milestone => {
      expect(milestone.description.length).toBeLessThan(milestone.detailedInfo.length);
    });
  });
});

describe('Milestone Time Ranges', () => {
  it('should have a milestone within the first day', () => {
    expect(healthMilestones.some(m => m.days <= 1)).toBe(true);
  });

  it('should have a milestone reached at 1 week', () => {
    expect(healthMilestones.some(m => m.days === 7)).toBe(true);
  });

  it('should have a milestone reached at 1 year', () => {
    expect(healthMilestones.some(m => m.days === 365)).toBe(true);
  });

  it('should have long-term milestones up to 20 years', () => {
    expect(healthMilestones[healthMilestones.length - 1].days).toBe(7300);
  });
});

describe('Milestone i18n', () => {
  [['de', de], ['en', en]].forEach(([lang, locale]) => {
    it(`should have title, description and detailedInfo for every milestone in ${lang}`, () => {
      healthMilestones.forEach(milestone => {
        const entry = locale.milestonesData[milestone.id];
        expect(entry, `${lang}: ${milestone.id}`).toBeDefined();
        expect(entry.title.trim().length).toBeGreaterThan(0);
        expect(entry.description.trim().length).toBeGreaterThan(0);
        expect(entry.detailedInfo.trim().length).toBeGreaterThan(0);
      });
    });
  });
});

describe('Milestone Progress Calculation', () => {
  // Helper to find reached and next milestone
  function findMilestoneProgress(days) {
    const achieved = [];
    let next = null;

    for (const milestone of healthMilestones) {
      if (days >= milestone.days) {
        achieved.push(milestone);
      } else if (!next) {
        next = milestone;
      }
    }

    return { achieved, next };
  }

  it('should find no achieved milestones at day 0', () => {
    const { achieved, next } = findMilestoneProgress(0);
    expect(achieved.length).toBe(0);
    expect(next).toBeDefined();
    expect(next.days).toBe(healthMilestones[0].days);
  });

  it('should find first milestone as next at start', () => {
    const { next } = findMilestoneProgress(0);
    expect(next.id).toBe(healthMilestones[0].id);
  });

  it('should find correct progress at 1 day', () => {
    const { achieved, next } = findMilestoneProgress(1);
    expect(achieved.length).toBeGreaterThanOrEqual(2);
    expect(next.days).toBeGreaterThan(1);
  });

  it('should find correct progress at 365 days', () => {
    const { achieved, next } = findMilestoneProgress(365);
    expect(achieved.length).toBeGreaterThanOrEqual(10);
    expect(next.days).toBeGreaterThan(365);
  });

  it('should find all milestones achieved after 20 years', () => {
    const { achieved, next } = findMilestoneProgress(7301);
    expect(achieved.length).toBe(healthMilestones.length);
    expect(next).toBeNull();
  });
});
