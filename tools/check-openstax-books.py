# QA for the generated OpenStax markdown books: internal links, anchors,
# images, fence safety. Usage: python tools/check-openstax-books.py
import glob
import json
import os
import re
import sys


def heading_slug(raw: str) -> str:
    s = re.sub(r'!\[([^\]]*)\]\([^)]*\)', r'\1', raw)
    s = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', s)
    s = re.sub(r'\$[^$]*\$', '', s)
    s = re.sub(r'`([^`]*)`', r'\1', s)
    s = re.sub(r'~~([^~]+)~~', r'\1', s)
    s = re.sub(r'\*\*([^*]+)\*\*', r'\1', s)
    s = re.sub(r'\*([^*]+)\*', r'\1', s)
    s = re.sub(r'\\[a-zA-Z]+', '', s)
    s = s.lower().strip()
    s = re.sub(r'\s+', '-', s)
    return ''.join(c if (c.isalnum() or c == '-') else '' for c in s)


def check_book(d):
    problems = []
    files = {os.path.basename(f) for f in glob.glob(os.path.join(d, '*.md'))}
    anchors = {}
    for f in files:
        text = open(os.path.join(d, f), encoding='utf-8').read()
        anchors[f] = set()
        for m in re.finditer(r'^#{1,6} (.*)$', text, re.M):
            anchors[f].add(heading_slug(m.group(1)))
        # images exist
        for m in re.finditer(r'!\[[^\]\n]*\]\(([^)\s]+)\)', text):
            src = m.group(1)
            if not os.path.exists(os.path.join(d, src)):
                problems.append(f'{f}: missing image {src}')
        # no paragraph line starts with a math fence (viewer display-fence bug)
        for i, line in enumerate(text.split('\n'), 1):
            t = line.strip()
            if t.startswith('\\(') and not t.endswith('\\)'):
                problems.append(f'{f}:{i}: line starts with unclosed \\( fence')
            if t.startswith('\\[') and not t.endswith('\\]'):
                problems.append(f'{f}:{i}: line starts with unclosed \\[ fence')
        # links (images already checked above; the '!' lookbehind excludes them)
        for m in re.finditer(r'(?<!!)\[[^\]\n]+\]\(([^)\s]+)\)', text):
            href = m.group(1)
            if href.startswith('http'):
                continue
            path_part, _, frag = href.partition('#')
            if path_part and path_part not in files:
                problems.append(f'{f}: link to missing file {href}')
            elif frag:
                target = path_part or f
                if target in anchors and frag not in anchors[target]:
                    problems.append(f'{f}: link to missing anchor {href}')
    return problems


def check_toc(d):
    problems = []
    toc = open(os.path.join(d, 'toc.yaml'), encoding='utf-8').read()
    for m in re.finditer(r'href: "?([^"\s]+)"?', toc):
        href = m.group(1)
        path_part, _, frag = href.partition('#')
        if path_part and not os.path.exists(os.path.join(d, path_part)):
            problems.append(f'toc.yaml: missing file {href}')
    # YAML structure: balanced items
    return problems


for d in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)),
                                       '..', 'examples', 'openstax-calculus-*'))):
    if not os.path.isdir(d):
        continue
    problems = check_book(os.path.abspath(d)) + check_toc(os.path.abspath(d))
    print(os.path.basename(os.path.abspath(d)), '->', len(problems), 'problems')
    for p in problems[:15]:
        print('  ', p)
