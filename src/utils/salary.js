const HOURS_PER_YEAR = 2080;
const SLIDER_MAX = 200; // shown as "$200k+", so it means "no upper limit"

// Parses "$120k - $160k" or "$40 - $60 / hr" into [min, max] in thousands per year
const parseSalaryRange = (salary = '') => {
    const amounts = (salary.match(/\d+(\.\d+)?/g) || []).map(Number);
    if (amounts.length === 0) return [0, 0];

    const isHourly = /\/\s*h(ou)?r/i.test(salary);
    const inThousands = isHourly ? amounts.map(a => (a * HOURS_PER_YEAR) / 1000) : amounts;
    return [Math.min(...inThousands), Math.max(...inThousands)];
};

// True when the job's pay range overlaps the selected range
export const matchesSalaryRange = (salary, [min, max]) => {
    const [jobMin, jobMax] = parseSalaryRange(salary);
    return jobMax >= min && (max >= SLIDER_MAX || jobMin <= max);
};
