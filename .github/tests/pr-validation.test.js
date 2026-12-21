const { readFileSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const assert = require('node:assert/strict');

const workflow = readFileSync(path.join(__dirname, '../workflows/pr-validation.yml'), 'utf8');
const script = workflow.split('          script: |\n')[1]
  .split('\n')
  .map(line => line.startsWith('            ') ? line.slice(12) : line)
  .join('\n');
const runValidation = new (Object.getPrototypeOf(async function () {}).constructor)('context', 'github', 'core', script);

const prefix = '## Summary\n\nUpdate documentation.\n\n## Related issue\n\nCloses #42\n\n';
const guidance = '<!-- For code changes: What checks were run, and what were the results? -->\n' +
  '<!-- For docs/config changes: N/A - Brief explanation -->';

for (const [name, section, expected] of [
  ['final Testing section', '## Testing\n\nN/A - Documentation only.\n', true],
  ['guidance with N/A', `## Testing\n\n${guidance}\nN/A - Documentation only`, true],
  ['guidance with results', `## Testing\n\n${guidance}\nTests passed.`, true],
  ['valid For docs description', '## Testing\n\nFor docs-only changes: N/A - markdownlint passed', true],
  ['section followed by heading', '## Testing\n\nTests passed.\n## Notes\n\nMore details', true],
  ['guidance alone', `## Testing\n\n${guidance}`, false],
  ['empty section before heading', `## Testing\n\n${guidance}\n## Notes\n\nNot testing`, false],
  ['unwrapped placeholder', '## Testing\n\nWhat checks were run, and what were the results?', false],
  ['missing section', '## Notes\n\nTests passed.', false]
]) {
  test(name, async () => {
    let failure;
    await runValidation(
      { payload: { pull_request: { body: prefix + section, number: 1 } }, repo: {} },
      { rest: { pulls: { listReviews: async () => ({ data: [] }) } } },
      { info() {}, notice() {}, setFailed(message) { failure = message; } }
    );
    assert.equal(!failure, expected, failure);
  });
}
