#!/usr/bin/env python3
"""Convert the OpenStax calculus bundle (CNXML + MathML) into Matan Viewer
markdown books (one folder per volume: book.yaml, toc.yaml, chapter_*.md,
appendix_*.md, preface.md, cover.jpg, images/).

Usage: python tools/openstax-cnxml2md.py [--volume 1|2|3] (default: all)
"""
import json
import os
import re
import shutil
import sys

from lxml import etree

SRC = os.environ.get('OPENSTAX_SRC', r'E:\github\osbooks-calculus-bundle')
DST = os.environ.get('MATAN_DST', r'E:\Matan\examples')

M_NS = 'http://www.w3.org/1998/Math/MathML'
MATH_TAGS = {
    'math', 'mrow', 'mi', 'mn', 'mo', 'mtext', 'mspace', 'msup', 'msub',
    'msubsup', 'mfrac', 'msqrt', 'mroot', 'mfenced', 'mtable', 'mtr', 'mtd',
    'munder', 'mover', 'munderover', 'mstyle', 'mpadded', 'menclose', ' malign',
}

UPDATED = '2026-12-12'


# --------------------------------------------------------------------------
# MathML -> LaTeX
# --------------------------------------------------------------------------

GREEK = {
    'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'ε': 'epsilon',
    'ϵ': 'varepsilon', 'ζ': 'zeta', 'η': 'eta', 'θ': 'theta', 'ϑ': 'vartheta',
    'ι': 'iota', 'κ': 'kappa', 'λ': 'lambda', 'μ': 'mu', 'ν': 'nu', 'ξ': 'xi',
    'π': 'pi', 'ρ': 'rho', 'ϱ': 'varrho', 'σ': 'sigma', 'ς': 'varsigma',
    'τ': 'tau', 'υ': 'upsilon', 'φ': 'phi', 'ϕ': 'varphi', 'χ': 'chi',
    'ψ': 'psi', 'ω': 'omega', 'Γ': 'Gamma', 'Δ': 'Delta', 'Θ': 'Theta',
    'Λ': 'Lambda', 'Ξ': 'Xi', 'Π': 'Pi', 'Σ': 'Sigma', 'Φ': 'Phi',
    'Ψ': 'Psi', 'Ω': 'Omega',
}

FUNCS = {
    'sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'arcsin', 'arccos', 'arctan',
    'sinh', 'cosh', 'tanh', 'coth', 'sech', 'csch', 'log', 'ln', 'lg', 'exp',
    'lim', 'max', 'min', 'sup', 'inf', 'det', 'gcd', 'arg', 'deg', 'hom',
    'ker', 'Pr', 'proj', 'curl', 'div', 'grad',
}

# KaTeX has no \sech / \csch / \proj / \curl / \grad (and \div is the
# math-mode symbol, not a function) — spell those via \operatorname
KATEX_FUNCS = {'sech', 'csch', 'proj', 'curl', 'div', 'grad'}


def func_tex(name: str) -> str:
    if name in KATEX_FUNCS:
        return r'\operatorname{%s} ' % name
    return '\\' + name + ' '

OPS = {
    '−': '-', '–': '-', '—': '-',
    '≤': r'\le', '≥': r'\ge', '≠': r'\ne', '≈': r'\approx', '≡': r'\equiv',
    '≅': r'\cong', '≃': r'\simeq', '∼': r'\sim', '≲': r'\lesssim',
    '≪': r'\ll', '≫': r'\gg', '∝': r'\propto',
    '×': r'\times', '⋅': r'\cdot', '∙': r'\cdot', '·': r'\cdot ', '÷': r'\div',
    '±': r'\pm', '∓': r'\mp', '∘': r'\circ', '◦': r'\circ', '∗': r'\ast', '⋆': r'\star',
    '•': r'\bullet ', '‴': r'\prime\prime\prime ', '↛': r'\nrightarrow ',
    '⊕': r'\oplus', '⊗': r'\otimes', '⊖': r'\ominus', '⊙': r'\odot',
    '∂': r'\partial', '∇': r'\nabla',
    '∫': r'\int', '∬': r'\iint', '∭': r'\iiint', '∮': r'\oint',
    '∑': r'\sum', '∏': r'\prod', '⋃': r'\bigcup', '⋂': r'\bigcap',
    '∪': r'\cup', '∩': r'\cap', '∈': r'\in', '∉': r'\notin',
    '⊂': r'\subset', '⊆': r'\subseteq', '⊄': r'\not\subset',
    '⊃': r'\supset', '⊇': r'\supseteq', '∅': r'\emptyset',
    '∧': r'\wedge', '∨': r'\vee', '¬': r'\neg', '∀': r'\forall',
    '∃': r'\exists', '∴': r'\therefore', '∵': r'\because',
    '→': r'\to', '←': r'\gets', '↔': r'\leftrightarrow', '↦': r'\mapsto',
    '⇒': r'\Rightarrow', '⇐': r'\Leftarrow', '⇔': r'\Leftrightarrow',
    '↑': r'\uparrow', '↓': r'\downarrow', '↗': r'\nearrow', '↘': r'\searrow',
    '∞': r'\infty', '′': r'\prime', '″': r'\prime\prime',
    '°': r'^\circ ', 'º': r'^\circ ', '…': r'\dots', '⋯': r'\cdots', '⋮': r'\vdots',
    '⋱': r'\ddots', '∣': r'\mid', '∥': r'\parallel', '∠': r'\angle',
    '⊥': r'\perp', '≜': r'\triangleq', '≝': r'\triangleq',
    '⁢': '', '⁡': '', '⁣': '', '⁤': '',
    '⌈': r'\lceil', '⌉': r'\rceil', '⌊': r'\lfloor', '⌋': r'\rfloor',
    '⟨': r'\langle', '⟩': r'\rangle', '〈': r'\langle', '〉': r'\rangle',
    '〈': r'\langle', '〉': r'\rangle',
    '‖': r'\|', '%': r'\%', '¢': '', '¥': r'\text{¥}',
}

# fences that get \left..\right in mfenced contexts
FENCE = {
    '(': '(', ')': ')', '[': '[', ']': ']', '|': '|', '‖': r'\|',
    '{': r'\{', '}': r'\}', '<': r'\langle', '>': r'\rangle',
    '⌊': r'\lfloor', '⌋': r'\rfloor', '⌈': r'\lceil', '⌉': r'\rceil',
}

BIG_OPS = {'\\sum', '\\prod', '\\int', '\\iint', '\\iiint', '\\oint',
           '\\bigcup', '\\bigcap', '\\lim'}

TEX_ESCAPES = {
    '\\': r'\textbackslash{}', '{': r'\{', '}': r'\}', '#': r'\#',
    '%': r'\%', '&': r'\&', '_': r'\_', '^': r'\^{}',
    '~': r'~', '$': r'\$',
}


def tex_escape_text(s: str) -> str:
    # KaTeX text mode: '~' is a no-break space, '^' needs \^{}; \# \& are not
    # supported by KaTeX but stay correct LaTeX
    return ''.join('~' if c == '~' else TEX_ESCAPES.get(c, c) for c in s)


def _local(e):
    return etree.QName(e).localname


def _text(e):
    return ''.join(e.itertext())


def mi_tex(e):
    variant = e.get('mathvariant', '')
    body = ''.join(e.itertext())
    body = body.replace('\u00a0', ' ')
    if variant in ('bold', 'bold-italic'):
        return r'\mathbf{%s}' % body
    if variant == 'normal':
        return r'\mathrm{%s}' % body
    if variant == 'sans-serif':
        return r'\mathsf{%s}' % body
    if variant == 'monospace':
        return r'\mathtt{%s}' % body
    if len(body) == 1:
        return GREEK.get(body, body) if body in GREEK else esc_math_char(body)
    if body in FUNCS:
        return func_tex(body)
    # multi-char identifier (e.g. "avg", "x." ) -> keep chars, map greek/escape
    return ''.join(GREEK.get(c, esc_math_char(c)) for c in body)


def esc_math_char(c):
    """Map a literal character for math mode: greek and known operators to
    commands, quotes/dashes to LaTeX equivalents, '$' to the dollar mark."""
    if c == '$':
        return DOLLAR_MARK
    if c in GREEK:
        return '\\' + GREEK[c] + ' '
    if c in OPS:
        v = OPS[c]
        return v + ' ' if (v.startswith('\\') and not v.endswith(' ')) else v
    if c == '’':
        return r'^{\prime} '
    if c == '′':
        return r'\prime '
    if c == '‘':
        return '`'
    if c == '“':
        return '``'
    if c == '”':
        return "''"
    if c == '–':
        return '--'
    if c == '—':
        return '---'
    if c in ('\u200b', '\ufeff', '\u200c', '\u200d'):
        return ''
    if c.isalnum() or c in ".,;:!?()[]|+-*/=<> '\"~^\\{}":
        return c
    return TEX_ESCAPES.get(c, c)


def mo_tex(e):
    body = ''.join(e.itertext())
    out = []
    for c in body:
        if c == '<':
            out.append('<')
        elif c == '>':
            out.append('>')
        elif c in OPS:
            v = OPS[c]
            # a trailing space keeps the command from gluing to the next token
            out.append(v + ' ' if v.startswith('\\') else v)
        elif c in FENCE:
            out.append(FENCE[c])
        elif c == ' ' or c == '\u00a0':
            out.append(' ')
        else:
            out.append(esc_math_char(c))
    return ''.join(out)


DOLLAR_MARK = ''  # private-use placeholder for a literal '$' inside math
CENT_MARK = chr(0xE001)  # likewise for the cent sign (no KaTeX glyph)


def mtext_tex(e):
    body = ''.join(e.itertext()).strip()
    # a literal '$' cannot be rendered by KaTeX math at all: leave a placeholder
    # that the renderer splits on (see Renderer.dollar_split)
    if '$' in body:
        return DOLLAR_MARK * body.count('$')
    # a symbol-only mtext is real math (unary minus, greek cap, degree, …)
    if len(body) == 1 and body in OPS:
        v = OPS[body]
        return v + ' ' if (v.startswith('\\') and not v.endswith(' ')) else v
    if len(body) == 1 and body in GREEK:
        return '\\' + GREEK[body] + ' '
    if body in FUNCS:
        return func_tex(body) + ' '
    body = body.replace('−', '-').replace('\u00a0', ' ')
    body = body.replace('\u200b', '').replace('\ufeff', '')
    # mixed text/symbol content: symbols become commands, words stay \text{}
    out = []
    run = ''
    for c in body:
        if c in OPS or c in GREEK:
            if run:
                out.append(r'\text{%s}' % tex_escape_text(run))
                run = ''
            v = OPS[c] if c in OPS else '\\' + GREEK[c]
            out.append(v + ' ' if (v.startswith('\\') and not v.endswith(' ')) else v)
        else:
            run += c
    if run:
        out.append(r'\text{%s}' % tex_escape_text(run))
    return ''.join(out)


def children_tex(e):
    return ''.join(tex(c) for c in e)


def sub(base):
    return r'{%s}' % base


def tex(e):
    """Convert a MathML element to a LaTeX string."""
    t = _local(e)
    if t == 'math':
        return children_tex(e).replace('\u200b', '').replace('\ufeff', '')
    if t == 'mrow' or t == 'mpadded':
        kids = list(e)
        # piecewise function: { \begin{cases} ... \end{cases} }
        if (len(kids) == 2 and _local(kids[0]) == 'mo'
                and ''.join(kids[0].itertext()).strip() == '{'
                and _local(kids[1]) in ('mrow', 'mtable')
                and any(_local(d) == 'mtable' for d in kids[1].iter())):
            inner = kids[1]
            while _local(inner) != 'mtable':
                inner = next(iter(inner))
            return cases_tex(inner)
        return children_tex(e)
    if t == 'mi':
        return mi_tex(e)
    if t == 'mn':
        body = ''.join(e.itertext()).strip().replace('−', '-').replace('\u00a0', ' ')
        return ''.join(c if (c.isdigit() or c in '.,') else esc_math_char(c) for c in body)
    if t == 'mo':
        return mo_tex(e)
    if t == 'mtext':
        return mtext_tex(e)
    if t == 'mspace':
        return r'\;'
    if t == 'mstyle':
        variant = e.get('mathvariant', '')
        inner = children_tex(e)
        if 'bold' in variant:
            return r'\mathbf{%s}' % inner
        return inner
    if t == 'msup':
        b, s = list(e)[:2]
        return r'{%s}^{%s}' % (tex(b), tex(s))
    if t == 'msub':
        b, s = list(e)[:2]
        return r'{%s}_{%s}' % (tex(b), tex(s))
    if t == 'msubsup':
        b, sub_, sup_ = list(e)[:3]
        return r'{%s}_{%s}^{%s}' % (tex(b), tex(sub_), tex(sup_))
    if t == 'mfrac':
        num, den = list(e)[:2]
        return r'\frac{%s}{%s}' % (tex(num), tex(den))
    if t == 'msqrt':
        return r'\sqrt{%s}' % children_tex(e)
    if t == 'mroot':
        b, r = list(e)[:2]
        return r'\sqrt[%s]{%s}' % (tex(r), tex(b))
    if t == 'mfenced':
        open_ = e.get('open', '(')
        close = e.get('close', ')')
        seps = e.get('separators', ',')
        kids = list(e)
        if not seps:
            seps = [','] * (len(kids) - 1)
        parts = [tex(k) for k in kids]
        body = ''
        for i, p in enumerate(parts):
            body += p
            if i < len(parts) - 1:
                body += seps[min(i, len(seps) - 1)] if seps else ','
        o = FENCE.get(open_, open_) if open_ else '.'
        c = FENCE.get(close, close) if close else '.'
        if o == '.' or c == '.':
            return r'\left%s %s \right%s' % (o, body, c)
        return r'\left%s %s \right%s' % (o, body, c)
    if t == 'mtable':
        return matrix_tex(e)
    if t == 'mtr':
        return ' & '.join(tex(c) for c in e)
    if t == 'mtd':
        return children_tex(e)
    if t == 'munderover':
        b, u, o = list(e)[:3]
        bt, ut, ot = tex(b), tex(u), tex(o)
        if bt.strip() in BIG_OPS or bt.strip() == r'\lim':
            return r'%s_{%s}^{%s}' % (bt.strip(), ut, ot)
        return r'\overset{%s}{\underset{%s}{%s}}' % (ot, ut, bt)
    if t == 'munder':
        b, u = list(e)[:2]
        bt, ut = tex(b), tex(u)
        if '⏟' in ut:
            # an underbrace annotation: the brace sits under the base
            return r'\underbrace{%s}' % bt
        if bt.strip() in BIG_OPS or bt.strip() == r'\lim':
            return r'%s_{%s}' % (bt.strip(), ut)
        if bt == r'\to':
            return r'\xleftarrow{%s}' % ut
        if bt == r'\Rightarrow':
            return r'\xLeftarrow{%s}' % ut
        return r'\underset{%s}{%s}' % (ut, bt)
    if t == 'mover':
        b, o = list(e)[:2]
        bt, ot = tex(b), tex(o)
        if bt.strip() in BIG_OPS or bt.strip() == r'\lim':
            return r'%s^{%s}' % (bt.strip(), ot)
        over_map = {
            '^': r'\hat{%s}', 'ˆ': r'\hat{%s}', '~': r'\tilde{%s}', '˜': r'\tilde{%s}',
            '˙': r'\dot{%s}', '¨': r'\ddot{%s}', '¯': r'\bar{%s}', '‾': r'\overline{%s}',
            '→': r'\overrightarrow{%s}', '←': r'\overleftarrow{%s}',
            '↔': r'\overleftrightarrow{%s}',
        }
        if ot in over_map:
            return over_map[ot] % bt
        if '⏞' in ot or 'overbrace' in ot:
            return r'\overbrace{%s}' % bt
        if bt == r'\to':
            return r'\xrightarrow{%s}' % ot
        if bt == r'\Rightarrow':
            return r'\xRightarrow{%s}' % ot
        if bt == r'\leftrightarrow':
            return r'\xleftrightarrow{%s}' % ot
        return r'\overset{%s}{%s}' % (ot, bt)
    if t == 'menclose':
        return children_tex(e)
    return children_tex(e)


def matrix_tex(tbl):
    rows = []
    for tr in e_children(tbl, 'mtr'):
        cells = [children_tex(td) for td in e_children(tr, 'mtd')]
        rows.append(' & '.join(cells))
    return r'\begin{matrix}%s\end{matrix}' % r'\\'.join(rows)


def cases_tex(tbl):
    rows = []
    for tr in e_children(tbl, 'mtr'):
        cells = [children_tex(td) for td in e_children(tr, 'mtd')]
        rows.append(' & '.join(cells))
    return r'\begin{cases}%s\end{cases}' % r'\\'.join(rows)


def e_children(e, local):
    return [c for c in e if _local(c) == local]


# --------------------------------------------------------------------------
# GitHub-style heading slug (mirrors viewer/src/domain/toc.ts headingSlug)
# --------------------------------------------------------------------------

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
    s = ''.join(c if (c.isalnum() or c == '-') else '' for c in s)
    return s


# --------------------------------------------------------------------------
# unicode sub/superscripts for <sub>/<sup> in prose
# --------------------------------------------------------------------------

SUP_MAP = {'0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵',
           '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻',
           '=': '⁼', '(': '⁽', ')': '⁾', 'a': 'ᵃ', 'b': 'ᵇ', 'c': 'ᶜ',
           'd': 'ᵈ', 'e': 'ᵉ', 'f': 'ᶠ', 'g': 'ᵍ', 'h': 'ʰ', 'i': 'ⁱ',
           'j': 'ʲ', 'k': 'ᵏ', 'l': 'ˡ', 'm': 'ᵐ', 'n': 'ⁿ', 'o': 'ᵒ',
           'p': 'ᵖ', 'r': 'ʳ', 's': 'ˢ', 't': 'ᵗ', 'u': 'ᵘ', 'v': 'ᵛ',
           'w': 'ʷ', 'x': 'ˣ', 'y': 'ʸ', 'z': 'ᶻ'}
SUB_MAP = {'0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅',
           '6': '₆', '7': '₇', '8': '₈', '9': '₉', '+': '₊', '-': '₋',
           '=': '₌', '(': '₍', ')': '₎', 'a': 'ₐ', 'e': 'ₑ', 'h': 'ₕ',
           'i': 'ᵢ', 'j': 'ⱼ', 'k': 'ₖ', 'l': 'ₗ', 'm': 'ₘ', 'n': 'ₙ',
           'o': 'ₒ', 'p': 'ₚ', 'r': 'ᵣ', 's': 'ₛ', 't': 'ₜ', 'u': 'ᵤ',
           'v': 'ᵥ', 'x': 'ₓ'}


def sup_text(s):
    return ''.join(SUP_MAP.get(c, c) for c in s)


def sub_text(s):
    return ''.join(SUB_MAP.get(c, c) for c in s)


# --------------------------------------------------------------------------
# Volume model and conversion
# --------------------------------------------------------------------------

class Module:
    def __init__(self, mid, path, doc):
        self.id = mid
        self.path = path
        self.doc = doc
        self.title = doc.findtext('{*}title') or mid
        self.cls = doc.get('class', '')
        content = doc.find('{*}content')
        self.content = content if content is not None else doc
        abstract = doc.find('.//{*}metadata/{*}abstract')
        self.abstract = abstract if abstract is not None else None
        # filled by numbering:
        self.file = None
        self.chapter = None      # 1-based chapter number (None for preface/appendix)
        self.section = None      # section number within chapter (None for intro module)
        self.is_intro = False
        self.appendix_letter = None


class Volume:
    def __init__(self, num, coll_path):
        self.num = num
        self.coll_path = coll_path
        self.modules = {}        # id -> Module
        self.order = []          # entries: ('module', id) | ('chapter', title, [ids])
        self.figures = {}        # id -> (chapter, number)
        self.examples = {}       # id -> (chapter, number)
        self.checkpoints = {}    # id -> (chapter, number)
        self.elem_refs = {}      # id -> dict(kind, module, ...)
        self.images = set()
        self.warnings = []

    def load(self):
        coll = etree.parse(self.coll_path).getroot()
        for node in coll.iter():
            ln = _local(node)
            if ln == 'module' and node.get('document'):
                self._register(node.get('document'))
        # walk in order
        content = None
        for node in coll.iter():
            if _local(node) == 'content':
                content = node
                break
        for child in content:
            ln = _local(child)
            if ln == 'module':
                self.order.append(('module', child.get('document')))
            elif ln == 'subcollection':
                title = child.findtext('{*}title') or 'Chapter'
                ids = [m.get('document') for m in child.iter()
                       if _local(m) == 'module' and m.get('document')]
                self.order.append(('chapter', title, ids))

    def _register(self, mid):
        if mid in self.modules:
            return
        path = os.path.join(SRC, 'modules', mid, 'index.cnxml')
        if not os.path.exists(path):
            self.warnings.append(f'missing module {mid}')
            return
        parser = etree.XMLParser(recover=True, huge_tree=True)
        doc = etree.parse(path, parser).getroot()
        self.modules[mid] = Module(mid, path, doc)

    # ---- pass A: numbering ----------------------------------------------
    def number(self):
        chap = 0
        for entry in self.order:
            if entry[0] == 'module':
                continue
            chap += 1
            ids = entry[2]
            sec = -1
            fig_no = 0
            ex_no = 0
            cp_no = 0
            for mid in ids:
                m = self.modules.get(mid)
                if m is None:
                    continue
                m.chapter = chap
                m.file = f'chapter_{chap:02d}.md'
                if m.cls == 'introduction':
                    m.is_intro = True
                    m.section = 0
                    sec = 0
                else:
                    sec += 1
                    m.section = sec
                for el in m.doc.iter():
                    eid = el.get('id')
                    if not eid:
                        continue
                    ln = _local(el)
                    if ln in MATH_TAGS:
                        continue
                    if ln == 'figure':
                        cls = el.get('class', '')
                        if 'splash' in cls:
                            self.figures[eid] = (chap, 0)
                        else:
                            fig_no += 1
                            self.figures[eid] = (chap, fig_no)
                        self.elem_refs[eid] = {'kind': 'figure', 'module': mid,
                                               'splash': 'splash' in cls}
                    elif ln == 'example':
                        ex_no += 1
                        self.examples[eid] = (chap, ex_no)
                        self.elem_refs[eid] = {'kind': 'example', 'module': mid}
                    elif ln == 'section':
                        self.elem_refs[eid] = {'kind': 'section', 'module': mid}
                    elif ln == 'equation':
                        self.elem_refs[eid] = {'kind': 'equation', 'module': mid}
                    elif ln == 'exercise':
                        parent_cls = ''
                        p = el.getparent()
                        while p is not None and _local(p) != 'note':
                            p = p.getparent()
                        if p is not None:
                            parent_cls = p.get('class', '')
                        if 'checkpoint' in el.get('class', '') or 'checkpoint' in parent_cls:
                            cp_no += 1
                            self.checkpoints[eid] = (chap, cp_no)
                            self.elem_refs[eid] = {'kind': 'checkpoint', 'module': mid}
                        else:
                            self.elem_refs[eid] = {'kind': 'exercise', 'module': mid}
                    else:
                        self.elem_refs[eid] = {'kind': 'other', 'module': mid}
        # standalone modules (preface / appendices)
        letter = 0
        for entry in self.order:
            if entry[0] != 'module':
                continue
            m = self.modules.get(entry[1])
            if m is None:
                continue
            if m.cls == 'preface':
                m.file = 'preface.md'
            elif m.cls == 'appendix' or 'appendix' in m.cls:
                letter += 1
                m.appendix_letter = chr(ord('A') + letter - 1)
                m.file = f'appendix_{m.appendix_letter}.md'
            else:
                m.file = f'{m.id}.md'
            self.elem_refs.setdefault(m.id, {'kind': 'module', 'module': m.id})

    def module_label(self, mid, link=False):
        m = self.modules.get(mid)
        if m is None:
            return None, None
        if m.chapter is not None:
            if m.is_intro:
                return f'Chapter {m.chapter}', (m.file if link else None)
            return (f'Section {m.chapter}.{m.section}',
                    (f'{m.file}#{heading_slug(self.section_heading(m))}' if link else None))
        if m.appendix_letter:
            return (f'Appendix {m.appendix_letter}',
                    (m.file if link else None))
        return m.title, (m.file if link else None)

    def section_heading(self, m):
        if m.is_intro:
            return f'{m.chapter}.0. {m.title}'
        return f'{m.chapter}.{m.section}. {m.title}'


class Renderer:
    def __init__(self, vol: Volume):
        self.vol = vol
        self.md = None          # current module
        self.h_depth = 3        # heading depth for module sections (module title is ##)
        self.blocks = []
        self.para_buf = []
        self.images = vol.images
        self.unknown_tags = {}

    # ---- block helpers ----------------------------------------------------
    def flush(self):
        if self.para_buf:
            text = ' '.join(x for x in self.para_buf if x).strip()
            if text:
                self.blocks.append(text)
            self.para_buf = []

    def add(self, block):
        self.flush()
        if block:
            self.blocks.append(block.rstrip())

    # ---- inline ------------------------------------------------------------
    def walk_children(self, e):
        """Yield ('text', str) / ('el', child) in document order (tails included).
        A literal '$' in prose would pair with the next $…$ math delimiter in
        the viewer, so it is emitted as a '`$`' code span."""
        if e.text:
            yield ('text', e.text.replace('$', '`$`'))
        for c in e:
            yield ('el', c)
            if c.tail:
                yield ('text', c.tail.replace('$', '`$`'))

    def inline_children(self, e):
        parts = []
        for kind, x in self.walk_children(e):
            parts.append(x if kind == 'text' else self.inline(x))
        return ''.join(parts)

    def inline(self, e):
        t = _local(e)
        if t in MATH_TAGS:
            m = tex(e).strip()
            return self.math_span(m)
        if t == 'emphasis':
            effect = e.get('effect', 'italics')
            inner = self.inline_children(e).strip()
            if not inner:
                return ''
            if effect == 'bold':
                return f'**{inner}**'
            if effect == 'italics':
                return f'*{inner}*'
            if effect == 'bolditalics':
                return f'***{inner}***'
            return inner
        if t == 'term':
            inner = self.inline_children(e).strip()
            if e.get('class') == 'no-emphasis':
                return inner
            if inner.startswith('*') or inner.startswith('**'):
                return inner
            return f'*{inner}*'
        if t == 'sup':
            return sup_text(''.join(e.itertext()))
        if t == 'sub':
            return sub_text(''.join(e.itertext()))
        if t == 'link':
            return self.link(e)
        if t == 'newline':
            return ' '
        if t == 'foreign':
            return self.inline_children(e)
        if t == 'media':
            return ''  # media inside a para is handled at block level
        if t == 'image':
            return ''
        if t == 'title':
            return self.inline_children(e)
        if t == 'caption':
            return self.inline_children(e)
        if t == 'label':
            return ''
        # text node
        if not isinstance(e.tag, str):
            return e.text or ''
        self.unknown_tags[t] = self.unknown_tags.get(t, 0) + 1
        inner = self.inline_children(e)
        return inner

    def math_span(self, m: str) -> str:
        """Inline math delimiters. A literal dollar or cent sign cannot live
        in KaTeX math (no glyph, and the dollar would close the math
        delimiter), so each becomes a code span and the surrounding parts
        use (…); the first part keeps $…$ so the line never starts with an
        open-paren fence (the viewer reads that as display math)."""
        if DOLLAR_MARK not in m and CENT_MARK not in m:
            return '$' + m + '$'
        tokens = re.split('([' + DOLLAR_MARK + CENT_MARK + '])', m)
        parts = [t.strip() for t in tokens if t and t not in (DOLLAR_MARK, CENT_MARK)]
        if any(t.count('\\begin') != t.count('\\end') for t in parts):
            return "$" + "".join(parts) + "$"
        out = []
        first_math = True
        for tok in tokens:
            if not tok:
                continue
            if tok in (DOLLAR_MARK, CENT_MARK):
                out.append('`$`' if tok == DOLLAR_MARK else '`' + chr(162) + '`')
                continue
            t = tok.strip()
            if not t:
                continue
            if first_math:
                out.append('$' + t + '$')
                first_math = False
            else:
                out.append('\\(' + t + '\\)')
        return ''.join(out)
        tokens = re.split('([\ue000])', m)
        parts = [p.strip() for p in tokens if p and p not in ('\ue000', '')]
        if any(p.count(r'\begin') != p.count(r'\end') for p in parts):
            # a currency sign inside a matrix environment: drop it rather than
            # emit broken LaTeX
            return '$' + ''.join(parts) + '$'
        out = []
        first_math = True
        for tok in tokens:
            if not tok:
                continue
            if tok in ('\ue000', ''):
                out.append('`$`' if tok == '\ue000' else '`¢`')
                continue
            p = tok.strip()
            if not p:
                continue
            if first_math:
                out.append(f'${p}$')
                first_math = False
            else:
                out.append(f'\\({p}\\)')
        return ''.join(out)

    def link(self, e):
        url = e.get('url')
        inner = self.inline_children(e).strip()
        if url:
            if inner:
                label = inner.replace(']', ')')
                return f'[{label}]({url})'
            return url
        doc_id = e.get('document')
        target = e.get('target-id')
        if inner:
            return inner
        if doc_id and doc_id in self.vol.modules:
            label, href = self.vol.module_label(doc_id, link=True)
            if href:
                return f'[{label}]({href})'
            return label or doc_id
        if target:
            return self.ref_text(target, link=False)
        return ''

    def ref_text(self, eid, link=False):
        """Resolve a target-id reference to readable text."""
        ref = self.vol.elem_refs.get(eid)
        if ref is None:
            self.vol.warnings.append(f'unresolved ref {eid} in {self.md.id if self.md else "?"}')
            return 'the corresponding section'
        kind = ref['kind']
        mid = ref['module']
        if kind == 'figure':
            chap, num = self.vol.figures.get(eid, (self.md.chapter or 0, 0))
            if num:
                return f'Figure {chap}.{num}'
            return 'the opening figure'
        if kind == 'example':
            chap, num = self.vol.examples.get(eid, (0, 0))
            return f'Example {chap}.{num}'
        if kind == 'checkpoint':
            chap, num = self.vol.checkpoints.get(eid, (0, 0))
            return f'Checkpoint {chap}.{num}'
        # section / equation / other: point at the containing module section
        label, href = self.vol.module_label(mid, link=link)
        if href and mid != (self.md.id if self.md else None):
            return f'[{label}]({href})'
        return label or 'the corresponding section'

    # ---- blocks -----------------------------------------------------------
    def render_module(self, m: Module):
        self.md = m
        self.blocks = []
        self.para_buf = []
        # learning objectives
        if m.abstract is not None:
            items = [self.inline_children(it).strip()
                     for it in m.abstract.iter() if _local(it) == 'item']
            if items:
                self.add('**Learning Objectives.**')
                self.add('\n'.join(f'- {i}' for i in items))
        for child in m.content:
            self.block(child, depth=self.h_depth)
        self.flush()
        # glossary
        gloss = m.doc.find('{*}glossary')
        if gloss is not None:
            self.render_glossary(gloss)
        out = '\n\n'.join(b for b in self.blocks if b.strip())
        self.md = None
        return out + '\n'

    def block(self, e, depth):
        t = _local(e)
        if t in MATH_TAGS:
            self.para_buf.append(self.inline(e))
            return
        if t == 'para':
            buf = ''
            for kind, x in self.walk_children(e):
                if kind == 'text':
                    buf += x
                elif _local(x) in ('media', 'figure', 'table', 'equation', 'list', 'note'):
                    # block-level element inside a para: flush current text first
                    if buf.strip():
                        self.blocks.append(buf.strip())
                        buf = ''
                    self.block(x, depth)
                else:
                    buf += self.inline(x)
            if buf.strip():
                self.blocks.append(buf.strip())
            return
        if t == 'section':
            title = e.find('{*}title')
            title_txt = self.inline_children(title).strip() if title is not None else ''
            cls = e.get('class', '')
            if not title_txt:
                title_txt = 'Exercises' if 'section-exercises' in cls else 'Untitled'
            self.add(f'{"#"*min(depth,6)} {title_txt}')
            numbered_ex = 0
            for c in e:
                if _local(c) == 'title':
                    continue
                if _local(c) == 'exercise' and 'checkpoint' not in c.get('class', ''):
                    numbered_ex += 1
                    self.exercise(c, depth, numbered_ex, context='section')
                else:
                    self.block(c, depth + 1 if _local(c) == 'section' else depth)
            return
        if t == 'list':
            self.render_list(e, depth)
            return
        if t == 'figure':
            self.render_figure(e)
            return
        if t == 'media':
            self.render_media(e)
            return
        if t == 'equation':
            m = tex(e).strip()
            self.add(display_math(m))
            return
        if t == 'table':
            self.render_table(e)
            return
        if t == 'note':
            self.render_note(e, depth)
            return
        if t == 'example':
            self.render_example(e, depth)
            return
        if t == 'exercise':
            self.exercise(e, depth, None,
                          context='checkpoint' if 'checkpoint' in e.get('class', '') else 'standalone')
            return
        if t == 'title':
            return
        if t == 'glossary':
            self.render_glossary(e)
            return
        if t == 'content':
            for c in e:
                self.block(c, depth)
            return
        # default: recurse, treating children as blocks
        self.unknown_tags[t] = self.unknown_tags.get(t, 0) + 1
        for c in e:
            if isinstance(c.tag, str):
                self.block(c, depth)
            elif c.text and c.text.strip():
                self.para_buf.append(c.text.strip())

    # ---- specific blocks ----------------------------------------------------
    def render_list(self, e, depth):
        title = e.find('{*}title')
        if title is not None:
            txt = self.inline_children(title).strip()
            if txt:
                self.add(f'**{txt}**')
        ltype = e.get('list-type', 'bulleted')
        items = [c for c in e if _local(c) == 'item']
        lines = []
        for i, item in enumerate(items):
            content = self.item_content(item)
            if ltype == 'enumerated':
                marker = f'{i+1}.'
            else:
                style = e.get('number-style', '')
                if style == 'lower-alpha':
                    marker = f'- **{chr(ord("a") + (i % 26))}.**'
                elif style == 'upper-alpha':
                    marker = f'- **{chr(ord("A") + (i % 26))}.**'
                elif style == 'lower-roman':
                    marker = f'- **{to_roman(i+1).lower()}.**'
                elif style == 'upper-roman':
                    marker = f'- **{to_roman(i+1)}.**'
                else:
                    marker = '-'
            for j, chunk in enumerate(content):
                if j == 0:
                    lines.append(f'{marker} {chunk}' if marker == '-' or marker.endswith('.')
                                 else f'{marker} {chunk}')
                else:
                    lines.append('  ' + chunk.replace('\n', '\n  '))
        self.add('\n'.join(lines))

    def item_content(self, item):
        """Render an <item> as a list of paragraph strings / nested list lines."""
        chunks = []
        buf = ['']

        def flush():
            if buf[0].strip():
                chunks.append(buf[0].strip())
                buf[0] = ''

        def flow(e):
            for kind, x in self.walk_children(e):
                if kind == 'text':
                    buf[0] += x
                elif _local(x) in ('media', 'figure'):
                    flush()
                    media = x if _local(x) == 'media' else x.find('{*}media')
                    img = self.media_image(media) if media is not None else None
                    if img:
                        chunks.append(img)
                elif _local(x) == 'list':
                    flush()
                    self.render_list_to(chunks, x)
                elif _local(x) == 'equation':
                    flush()
                    m = tex(x).strip()
                    if m:
                        chunks.append(display_math(m))
                elif _local(x) == 'table':
                    flush()
                    tbl_blocks = []
                    self.block_to(tbl_blocks, x, 3)
                    chunks.extend(tbl_blocks)
                elif _local(x) == 'para':
                    flow(x)
                else:
                    buf[0] += self.inline(x)

        flow(item)
        flush()
        return chunks or ['']

    def render_list_to(self, out, e):
        tmp_md, tmp_blocks = self.md, self.blocks
        self.blocks = []
        self.render_list(e, 2)
        out.extend(self.blocks)
        self.blocks = tmp_blocks
        self.md = tmp_md

    def render_note(self, e, depth):
        # interactive checkpoint: <note class="checkpoint"><exercise>…
        if 'checkpoint' in e.get('class', ''):
            for c in e:
                if _local(c) == 'exercise':
                    self.exercise(c, depth, None, context='checkpoint')
                    return
        title = e.find('{*}title')
        lines = []
        head = ''
        if title is not None:
            t = self.inline_children(title).strip()
            if t:
                head = f'**{t}.**'
        first = True
        for c in e:
            if _local(c) == 'title':
                continue
            if _local(c) == 'para':
                # a para may embed media/figure: split into text lines + blocks
                segments = []
                buf = ''
                for kind, x in self.walk_children(c):
                    if kind == 'text':
                        buf += x
                    elif _local(x) in ('media', 'figure'):
                        if buf.strip():
                            segments.append(buf.strip())
                            buf = ''
                        self.block_to(segments, x, depth)
                    elif _local(x) in ('table', 'list', 'equation', 'note'):
                        if buf.strip():
                            segments.append(buf.strip())
                            buf = ''
                        self.block_to(segments, x, depth)
                    else:
                        buf += self.inline(x)
                if buf.strip():
                    segments.append(buf.strip())
                for seg in segments:
                    if first and head and not seg.startswith('!['):
                        lines.append(f'> {head} {seg}')
                        first = False
                    else:
                        if first and head:
                            lines.append(f'> {head}')
                            first = False
                        for ln in seg.split('\n'):
                            lines.append(f'> {ln}' if ln else '>')
            else:
                if first and head:
                    lines.append(f'> {head}')
                    first = False
                sub = []
                self.block_to(sub, c, depth)
                for blk in sub:
                    for ln in blk.split('\n'):
                        lines.append(f'> {ln}' if ln else '>')
        if not lines and head:
            lines.append(f'> {head}')
        self.add('\n'.join(lines))

    def block_to(self, out, e, depth):
        tmp = self.blocks
        self.blocks = []
        self.block(e, depth)
        out.extend(self.blocks)
        self.blocks = tmp

    def render_example(self, e, depth):
        chap, num = self.vol.examples.get(e.get('id'), (self.md.chapter or 0, 0))
        for ex in e:
            if _local(ex) == 'exercise':
                self.render_example_exercise(ex, depth, f'**Example {chap}.{num}.**')
                return
        # example without exercise wrapper
        self.add(f'**Example {chap}.{num}.**')

    def render_example_exercise(self, ex, depth, label):
        for c in ex:
            ln = _local(c)
            if ln == 'problem':
                self.problem_blocks(c, depth, label)
            elif ln == 'solution':
                self.solution_blocks(c, depth)
            elif ln == 'commentary':
                self.commentary_block(c, depth)

    def problem_blocks(self, prob, depth, label):
        title = prob.find('{*}title')
        ttl = self.inline_children(title).strip() if title is not None else ''
        prefix = label + (f' *{ttl}.*' if ttl else '')
        sub = []
        self.block_to(sub, prob, depth)
        # drop the title line if it leaked as a block
        sub = [b for b in sub if b.strip() and b.strip() != ttl]
        if sub:
            first = True
            for blk in sub:
                if first:
                    self.add(prefix + ' ' + blk)
                    first = False
                else:
                    self.add(blk)
        else:
            self.add(prefix)

    def solution_blocks(self, sol, depth):
        sub = []
        for c in sol:
            if _local(c) == 'title':
                continue
            self.block_to(sub, c, depth)
        # prepend the Solution label to the first text block
        for i, blk in enumerate(sub):
            if blk.startswith('![') or blk.startswith('|'):
                sub.insert(i, '**Solution.**')
                break
            sub[i] = f'**Solution.** {blk}'
            break
        else:
            sub.append('**Solution.**')
        for blk in sub:
            self.add(blk)

    def commentary_block(self, c, depth):
        ctype = c.get('type', '')
        title = c.find('{*}title')
        label = f'**{self.inline_children(title).strip() or ctype.capitalize()}.**'
        sub = []
        for ch in c:
            if _local(ch) == 'title':
                continue
            self.block_to(sub, ch, depth)
        if sub:
            self.add(label + ' ' + sub[0])
            for blk in sub[1:]:
                self.add(blk)
        else:
            self.add(label)

    def exercise(self, ex, depth, number, context):
        if context == 'checkpoint':
            chap, num = self.vol.checkpoints.get(ex.get('id'), (self.md.chapter or 0, 0))
            label = f'**Checkpoint {chap}.{num}.**'
        elif number is not None:
            label = f'**{number}.**'
        else:
            label = '**Exercise.**'
        for c in ex:
            ln = _local(c)
            if ln == 'problem':
                self.problem_blocks(c, depth, label)
            elif ln == 'solution':
                self.solution_blocks(c, depth)
            elif ln == 'commentary':
                self.commentary_block(c, depth)

    def media_image(self, media):
        img = None
        for c in media.iter():
            if _local(c) == 'image' and c.get('src'):
                img = c
                break
        if img is None:
            # video / flash / iframe: keep a link if present
            for c in media.iter():
                if _local(c) in ('video', 'flash', 'iframe', 'image') and c.get('src'):
                    return f'[media]({c.get("src")})'
            return None
        src = img.get('src')
        fname = src.split('/')[-1]
        self.images.add(fname)
        return f'images/{fname}'

    def render_media(self, media, caption_text=None):
        src = self.media_image(media)
        if src is None:
            return
        alt = (caption_text or media.get('alt') or '').strip()
        alt = alt.replace('\n', ' ')
        alt = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', alt)
        alt = alt.replace('[', '(').replace(']', ')')
        if src.endswith('.jpg') or src.endswith('.jpeg') or src.endswith('.png') or src.endswith('.webp'):
            self.add(f'![{alt}]({src})')
        else:
            self.add(f'[{alt or "media"}]({src})')

    def render_figure(self, fig):
        caption = fig.find('{*}title')
        cap_txt = None
        if caption is not None:
            cap_txt = self.inline_children(caption).strip()
        if cap_txt is None:
            cap = fig.find('{*}caption')
            if cap is not None:
                cap_txt = self.inline_children(cap).strip()
        media = fig.find('{*}media')
        if media is not None:
            self.render_media(media, caption_text=cap_txt)
        elif cap_txt:
            self.add(f'*{cap_txt}*')

    def render_table(self, tbl):
        thead = tbl.find('.//{*}thead')
        tbody = tbl.find('.//{*}tbody')
        rows = []
        header = None
        if thead is not None:
            for row in thead:
                if _local(row) == 'row':
                    header = [self.cell_text(en) for en in row if _local(en) == 'entry']
        body_rows = tbody if tbody is not None else tbl
        for row in body_rows:
            if _local(row) != 'row':
                continue
            cells = [self.cell_text(en) for en in row if _local(en) == 'entry']
            if cells:
                rows.append(cells)
        if not rows and not header:
            return
        # layout tables with no content at all carry nothing over
        if not any(c.strip() for r in rows for c in r) and not any(c.strip() for c in (header or [])):
            return
        ncols = max([len(r) for r in rows] + ([len(header)] if header else [1]))
        lines = []
        if header:
            lines.append('| ' + ' | '.join((header + [''] * ncols)[:ncols]) + ' |')
        else:
            lines.append('| ' + ' | '.join([''] * ncols) + ' |')
        lines.append('|' + '---|' * ncols)
        for r in rows:
            lines.append('| ' + ' | '.join((r + [''] * ncols)[:ncols]) + ' |')
        self.add('\n'.join(lines))

    def cell_text(self, entry):
        parts = []
        for c in entry:
            ln = _local(c)
            if ln == 'para':
                parts.append(self.inline_children(c).strip())
            elif ln in MATH_TAGS:
                parts.append(self.inline(c))
            else:
                txt = self.inline(c).strip()
                if txt:
                    parts.append(txt)
        txt = ' '.join(p for p in parts if p).strip()
        return txt.replace('|', r'\|').replace('\n', ' ')

    def render_glossary(self, gloss):
        defs = []
        for d in gloss:
            if _local(d) != 'definition':
                continue
            term = d.find('{*}term')
            meaning = d.find('{*}meaning')
            t = self.inline_children(term).strip() if term is not None else ''
            mean = self.inline_children(meaning).strip() if meaning is not None else ''
            if t and mean:
                defs.append(f'- **{t}** — {mean}')
            elif t:
                defs.append(f'- **{t}**')
        if defs:
            self.add('### Key Terms')
            self.add('\n'.join(defs))


def display_math(m: str) -> str:
    """Display math fence. A literal dollar or cent sign cannot live inside
    a display fence in KaTeX: the equation splits into a display part and
    inline parts joined by code spans, arranged so no output line starts
    with an open-paren fence (the viewer reads that as display math)."""
    if DOLLAR_MARK in m or CENT_MARK in m:
        # splitting inside a matrix environment would produce broken
        # LaTeX: only split when every part is environment-balanced
        tokens = re.split('([' + DOLLAR_MARK + CENT_MARK + '])', m)
        parts = [t.strip() for t in tokens if t and t not in (DOLLAR_MARK, CENT_MARK)]
        if any(t.count('\\begin') != t.count('\\end') for t in parts):
            return display_math(''.join(parts))
        tail = []
        for t in tokens[1:]:
            if t in (DOLLAR_MARK, CENT_MARK):
                tail.append('`$`' if t == DOLLAR_MARK else '`' + chr(162) + '`')
            elif t.strip():
                tail.append('\\(' + t.strip() + '\\)')
        tail = ''.join(tail)
        if parts:
            return '\\[' + parts[0] + '\\]' + (chr(10) + tail if tail else '')
        return tail
    if '$' in m:
        return f'\[{m}\]'
    return f'$${m}$$'


def to_roman(n):
    vals = [(1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'), (100, 'C'),
            (90, 'XC'), (50, 'L'), (40, 'XL'), (10, 'X'), (9, 'IX'),
            (5, 'V'), (4, 'IV'), (1, 'I')]
    out = ''
    for v, s in vals:
        while n >= v:
            out += s
            n -= v
    return out


# --------------------------------------------------------------------------
# book.yaml / toc.yaml / files
# --------------------------------------------------------------------------

LICENSE_TEXT = 'CC BY-NC-SA 4.0'


def book_yaml(vol, title):
    desc = (
        f'OpenStax {title}, converted from CNXML to the Matan markdown book format. '
        'MathML formulas are converted to LaTeX; interactive applets and videos are '
        'represented by links. Source: openstax.org, licensed under '
        'Creative Commons Attribution-NonCommercial-ShareAlike 4.0.'
    )
    lines = [
        f'title: {json.dumps(title)}',
        'authors:',
        '  - "OpenStax (Rice University)"',
        f'description: {json.dumps(desc)}',
        'categories:',
        '  - "Mathematics"',
        'tags:',
        '  - "calculus"',
        '  - "textbook"',
        '  - "english"',
        'language: en',
        f'license: {json.dumps(LICENSE_TEXT)}',
        'version: "1.0"',
        f'updated: {UPDATED}',
        '',
    ]
    return '\n'.join(lines)


def write_volume(vol: Volume):
    out_dir = os.path.join(DST, f'openstax-calculus-{vol.num}')
    os.makedirs(out_dir, exist_ok=True)
    img_dir = os.path.join(out_dir, 'images')
    os.makedirs(img_dir, exist_ok=True)

    # copy cover
    cover_src = os.path.join(SRC, 'cover', f'calculus-volume-{vol.num}-cover.jpg')
    if os.path.exists(cover_src):
        shutil.copyfile(cover_src, os.path.join(out_dir, 'cover.jpg'))

    # render chapter files
    toc_parts = []   # (part_name, [(chapter_name, file, [(section_label, anchor), ...])])
    main_part = (f'Calculus Volume {vol.num}', [])
    toc_parts.append(main_part)
    appendix_chapters = []

    chapter_titles = {}
    for entry in vol.order:
        if entry[0] == 'chapter':
            chap = len(chapter_titles) + 1
            chapter_titles[chap] = entry[1]

    r = Renderer(vol)
    chap_files = {}   # chap num -> (file, [(label, anchor)])
    for entry in vol.order:
        if entry[0] != 'chapter':
            continue
        chap = len(chap_files) + 1
        title = entry[1]
        sections = []
        body = [f'# Chapter {chap}. {title}']
        for mid in entry[2]:
            m = vol.modules.get(mid)
            if m is None:
                continue
            r.md = m
            md_text = r.render_module(m)
            if m.is_intro:
                head = f'## {chap}.0. {m.title}'
            else:
                head = f'## {chap}.{m.section}. {m.title}'
            body.append(head + '\n')
            body.append(md_text)
            sections.append((f'{chap}.{m.section}. {m.title}'
                             if not m.is_intro else f'{chap}.0. {m.title}',
                             heading_slug(head[3:])))
        fname = f'chapter_{chap:02d}.md'
        with open(os.path.join(out_dir, fname), 'w', encoding='utf-8', newline='\n') as f:
            f.write('\n\n'.join(b for b in body if b.strip()) + '\n')
        chap_files[chap] = (fname, sections)

    for entry in vol.order:
        if entry[0] != 'module':
            continue
        m = vol.modules.get(entry[1])
        if m is None:
            continue
        md_text = r.render_module(m)
        sections = []
        if m.appendix_letter:
            head = f'# Appendix {m.appendix_letter}. {m.title}'
        else:
            head = f'# {m.title}'
        with open(os.path.join(out_dir, m.file), 'w', encoding='utf-8', newline='\n') as f:
            f.write(head + '\n\n' + md_text)
        if m.appendix_letter:
            appendix_chapters.append((f'Appendix {m.appendix_letter}. {m.title}', m.file, sections))
        else:
            main_part[1].append((m.title, m.file, sections))

    for chap in sorted(chap_files):
        fname, sections = chap_files[chap]
        main_part[1].append((f'Chapter {chap}. {chapter_titles[chap]}', fname, sections))

    if appendix_chapters:
        toc_parts.append(('Appendices', appendix_chapters))

    # toc.yaml
    lines = [
        f'# Table of contents — OpenStax Calculus Volume {vol.num} (DocFX-style toc.yaml).',
        '# Generated by tools/openstax-cnxml2md.py from the OpenStax CNXML bundle.',
    ]
    for part_name, chapters in toc_parts:
        lines.append(f'- name: {json.dumps(part_name)}')
        if chapters:
            lines.append('  items:')
        for ch_name, ch_file, sections in chapters:
            lines.append(f'    - name: {json.dumps(ch_name)}')
            lines.append(f'      href: {ch_file}')
            if sections:
                lines.append('      items:')
            for label, anchor in sections:
                lines.append(f'        - name: {json.dumps(label)}')
                lines.append(f'          href: {ch_file}#{anchor}')
    with open(os.path.join(out_dir, 'toc.yaml'), 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(lines) + '\n')

    # book.yaml
    coll_title = 'Calculus Volume %d' % vol.num
    with open(os.path.join(out_dir, 'book.yaml'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(book_yaml(vol, coll_title))

    # copy images
    missing = []
    for fname in sorted(vol.images):
        src = os.path.join(SRC, 'media', fname)
        if os.path.exists(src):
            shutil.copyfile(src, os.path.join(img_dir, fname))
        else:
            missing.append(fname)
    if missing:
        vol.warnings.append(f'missing images: {missing}')

    return out_dir


def main():
    volumes = [int(x) for x in sys.argv[sys.argv.index('--volume') + 1:]] if '--volume' in sys.argv else [1, 2, 3]
    for v in volumes:
        coll = os.path.join(SRC, f'collections', f'calculus-volume-{v}.collection.xml')
        vol = Volume(v, coll)
        vol.load()
        vol.number()
        out = write_volume(vol)
        r_warnings = []
        print(f'volume {v}: {len(vol.modules)} modules, {len(vol.images)} images -> {out}')
        for w in vol.warnings[:20]:
            print('  WARNING:', w)
        if len(vol.warnings) > 20:
            print(f'  ... and {len(vol.warnings) - 20} more warnings')


if __name__ == '__main__':
    main()
