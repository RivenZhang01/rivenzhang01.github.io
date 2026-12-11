import assert from 'node:assert/strict';
import { readFile, access, readdir } from 'node:fs/promises';
const read = (path) => readFile(path, 'utf8');
const entries = JSON.parse(await read('content/generated.json'));
const root = await read('docs/index.html');
assert.match(root, /<h1[^>]*>Note<\/h1>/, 'The root must open Note directly');
assert.match(root, /href="\/notes\/"[^>]*aria-current="page"/);
assert.equal(await read('docs/styles/site.css'), await read('app/globals.css'));
assert.ok(
  entries.every(
    ({ section, url }) =>
      ['notes', 'blog', 'papers'].includes(section) &&
      url.startsWith('/' + section + '/'),
  ),
);
for (const section of ['notes', 'blog', 'papers', 'about']) {
  const html = await read('docs/' + section + '/index.html');
  assert.ok(html.includes('aria-current="page"'));
}
for (const retired of [
  'docs/notes/agent-loop',
  'docs/papers/daily',
  'docs/papers/agent-tool-use-2026',
  'docs/data/agent-tool-use-2026.json',
]) {
  await assert.rejects(access(retired), { code: 'ENOENT' });
}
const sitemap = await read('docs/sitemap.xml');
assert.ok(sitemap.includes('/about/'));
for (const entry of entries) {
  assert.ok(sitemap.includes(entry.url));
  const html = await read('docs' + entry.url + 'index.html');
  assert.ok(html.includes(entry.title));
  if (entry.showDate === false)
    assert.ok(!html.includes('<time'), 'Hidden dates must remain hidden');
}
async function htmlFiles(path) {
  const files = [];
  for (const entry of await readdir(path, { withFileTypes: true })) {
    const name = path + '/' + entry.name;
    if (entry.isDirectory()) files.push(...(await htmlFiles(name)));
    else if (entry.name.endsWith('.html')) files.push(name);
  }
  return files;
}
for (const file of await htmlFiles('docs')) {
  const html = await read(file);
  assert.ok(!html.includes('Fieldnotes'), 'Obsolete branding in ' + file);
  assert.ok(
    !/agent-tool-use-2026|\/papers\/daily\//.test(html),
    'Retired content in ' + file,
  );
  for (const [toc] of html.matchAll(
    /<nav[^>]*class="toc-links"[^>]*>[\s\S]*?<\/nav>/g,
  )) {
    for (const [, id] of toc.matchAll(/href="#([^"]+)"/g))
      assert.ok(
        html.includes(`id="${id}"`),
        `Broken Contents #${id} in ${file}`,
      );
  }
  if (html.includes('class="site-header"')) {
    const header = html.match(
      /<header class="site-header">[\s\S]*?<\/header>/,
    )?.[0];
    assert.deepEqual(
      [...header.matchAll(/<a[^>]*href="([^"]+)"/g)].map((match) => match[1]),
      ['/notes/', '/blog/', '/papers/', '/about/'],
    );
  }
  for (const [, pathname] of html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const decoded = decodeURIComponent(pathname);
    await access(
      'docs' + decoded + (decoded.endsWith('/') ? 'index.html' : ''),
    );
  }
}
console.log(
  'Export verified: navigation, links, article metadata and sitemap agree; no retired content is exported.',
);
