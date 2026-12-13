// Debug helper: dump the structure documentParser builds from a PDF.
// Usage: node scripts/debug_pdf_parser.js <input.pdf> <output.json>
const { parsePdfFile } = require('../src/utils/documentParser');
parsePdfFile(process.argv[2])
    .then(d => {
        require('fs').writeFileSync(process.argv[3], JSON.stringify(d, null, 1));
        console.log('TITLE', d.title, d.pageCount);
        const t = r => r.map(x => (x.code ? '`' + x.text + '`' : x.bold ? '**' + x.text + '**' : x.text)).join('');
        for (const s of d.sections) {
            console.log('\n## ', s.tag, '|', s.shortTitle, '|', s.range);
            for (const b of s.blocks) {
                if (b.type === 'subheading') console.log('  ### ' + b.text);
                else if (b.type === 'paragraph') console.log('    P' + (b.indented ? '>' : '') + ': ' + t(b.runs).slice(0, 110));
                else if (b.type === 'qa') console.log('    Q: ' + t(b.question).slice(0, 60) + '  || A: ' + t(b.answer).slice(0, 50));
                else if (b.type === 'list')
                    b.items.forEach((i, k) => console.log('    ' + (b.ordered ? k + 1 + '.' : '-') + ' ' + t(i).slice(0, 100)));
                else if (b.type === 'table') {
                    console.log('    TABLE hdr=[' + (b.header || []).map(t).join(' | ') + '] rows=' + b.rows.length);
                    b.rows.slice(0, 40).forEach(r => console.log('      | ' + r.map(c => t(c).slice(0, 45)).join(' | ')));
                }
            }
        }
    })
    .catch(e => {
        console.error(e);
        process.exit(1);
    });
