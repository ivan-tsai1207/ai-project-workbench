import { execFileSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { extname, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import GithubSlugger from 'github-slugger';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { toString } from 'mdast-util-to-string';
import { gfm } from 'micromark-extension-gfm';
import { parse, parseFragment } from 'parse5';
import { visit } from 'unist-util-visit';

const root = process.cwd();
const rootUrl = pathToFileURL(`${root}${sep}`);
const absoluteUrl = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i;
const markdownOptions = { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()] };
const htmlLinkAttributes = new Map([['a', 'href'], ['img', 'src']]);

function collectHtml(node, document, firstLine) {
  if (node.attrs) {
    const attributes = new Map(node.attrs.map(({ name, value }) => [name, value]));
    const anchor = attributes.get('id');
    const name = node.tagName === 'a' && attributes.get('name');
    if (anchor) document.anchors.add(anchor);
    if (name) document.anchors.add(name);

    const url = attributes.get(htmlLinkAttributes.get(node.tagName));
    if (url !== undefined && node.sourceCodeLocation) {
      const line = firstLine + node.sourceCodeLocation.startLine - 1;
      document.links.push({ url, line });
    }
  }

  for (const child of node.childNodes ?? []) collectHtml(child, document, firstLine);
}

function readDocument(file) {
  const contents = readFileSync(file, 'utf8');
  const document = { anchors: new Set(), links: [] };

  if (['.html', '.htm', '.svg'].includes(extname(file).toLowerCase())) {
    collectHtml(parse(contents, { sourceCodeLocationInfo: true }), document, 1);
    return document;
  }

  const slugger = new GithubSlugger();
  visit(fromMarkdown(contents, markdownOptions), node => {
    if (node.type === 'heading') {
      const heading = toString(node, { includeHtml: false, includeImageAlt: false });
      document.anchors.add(slugger.slug(heading));
    } else if (node.type === 'html') {
      collectHtml(parseFragment(node.value, { sourceCodeLocationInfo: true }), document, node.position.start.line);
    } else if (['link', 'image', 'definition'].includes(node.type)) {
      document.links.push({ url: node.url, line: node.position.start.line });
    }
  });

  return document;
}

const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z', '--', '*.md'], {
  encoding: 'utf8',
}).split('\0').filter(Boolean).sort();
const documents = new Map();
let checked = 0;
let errors = 0;

function documentAt(file) {
  if (!documents.has(file)) documents.set(file, readDocument(file));
  return documents.get(file);
}

function checkLink(source, url) {
  let target;
  let fragment;
  try {
    const destination = url.startsWith('/') ? new URL(`.${url}`, rootUrl) : new URL(url, pathToFileURL(source));
    target = fileURLToPath(destination);
    fragment = decodeURIComponent(destination.hash.slice(1));
  } catch {
    return 'Invalid internal link';
  }

  const relativeTarget = relative(root, target);
  if (relativeTarget === '..' || relativeTarget.startsWith(`..${sep}`)) return 'Target is outside the repository';

  const stats = statSync(target, { throwIfNoEntry: false });
  if (!stats) return 'Target file or directory does not exist';
  if (!fragment || fragment === 'top') return;

  // A directory link can point to a heading in its rendered README.
  const anchorFile = stats.isDirectory() ? resolve(target, 'README.md') : target;
  const supported = ['.md', '.html', '.htm', '.svg'].includes(extname(anchorFile).toLowerCase());
  if (!supported || !statSync(anchorFile, { throwIfNoEntry: false })?.isFile() ||
      !documentAt(anchorFile).anchors.has(fragment)) {
    return `Anchor #${fragment} does not exist`;
  }
}

for (const file of files) {
  const source = resolve(root, file);
  for (const { url, line } of documentAt(source).links) {
    if (absoluteUrl.test(url)) continue;
    checked++;
    const error = checkLink(source, url);
    if (error) {
      console.error(`${file}:${line}: ${error}: ${url}`);
      errors++;
    }
  }
}

console.log(`Checked ${checked} internal links in ${files.length} Markdown files: ${errors} error(s).`);
if (errors) process.exitCode = 1;
