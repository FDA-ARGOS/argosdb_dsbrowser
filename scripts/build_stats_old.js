const fs = require('fs');
const path = require('path');


const INPUT = path.join(__dirname, '../output/statistics_raw.json');
const OUTPUT = path.join(__dirname, '../app/public/static/data/statistics_summary.json');


function summarize(raw) {
function topN(obj, n) {
return Object.entries(obj)
.map(([key, value]) => ({ key, value }))
.sort((a, b) => b.value - a.value)
.slice(0, n);
}


return {
genus: topN(raw.genus, 2000),
kingdom: topN(raw.kingdom, 100),
location: topN(raw.location, 200),
host: topN(raw.host, 200),
sample_type: topN(raw.sample_type, 200),
};
}


(function build() {
console.log('Reading raw statistics from', INPUT);
const raw = JSON.parse(fs.readFileSync(INPUT, 'utf8'));


console.log('Summarizing…');
const summary = summarize(raw);


const outDir = path.dirname(OUTPUT);
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });


console.log('Writing summary to', OUTPUT);
fs.writeFileSync(OUTPUT, JSON.stringify(summary, null, 2));
console.log('Done.');
})();
