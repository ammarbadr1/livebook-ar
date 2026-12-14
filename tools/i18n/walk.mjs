// 找出一段 JS 源码里所有含汉字的字符串、模板字符串。抽取（extract.mjs）和换成译文（vite 插件）用同一套规则。
import { parseAst } from 'rolldown/parseAst';
export const HAN = /[㐀-鿿]/;
const RISKY_CALLS = new Set(['includes', 'indexOf', 'split', 'startsWith', 'endsWith', 'replace', 'replaceAll', 'match', 'has', 'get', 'set', 'delete', 'lastIndexOf', 'test']);

/** 返回 [{ start, end, kind: 'str'|'tpl', key, risky }]：start/end 是整个字面量（含引号）在源码里的位置 */
export function findUnits(code) {
  return findUnitsIn(code, parseAst(code, { sourceType: 'module' }));
}
function findUnitsIn(code, ast) {
  const out = [];
  const visit = (node, parent, pkey, gp) => {
    if (!node || typeof node.type !== 'string') return;
    if (node.type === 'ImportDeclaration' || node.type === 'ExportAllDeclaration' || node.type === 'ImportExpression') return;
    if (node.type === 'Literal' && typeof node.value === 'string' && HAN.test(node.value)) {
      out.push({ start: node.start, end: node.end, kind: 'str', key: node.value, risky: risk(node, parent, pkey, gp) });
      return;
    }
    if (node.type === 'Property' && !node.computed && !node.shorthand && node.key?.type === 'Identifier' && HAN.test(node.key.name) && parent?.type !== 'ObjectPattern') {
      out.push({ start: node.key.start, end: node.key.end, kind: 'idkey', key: node.key.name, risky: 'objkey' });
      visit(node.value, node, 'value', parent);
      return;
    }
    if (node.type === 'MemberExpression' && !node.computed && node.property?.type === 'Identifier' && HAN.test(node.property.name)) {
      const dot = code.lastIndexOf('.', node.property.start);
      out.push({ start: dot, end: node.property.end, kind: 'member', key: node.property.name, risky: 'index' });
      visit(node.object, node, 'object', parent);
      return;
    }
    if (node.type === 'TemplateLiteral' && node.quasis.some((q) => HAN.test(q.value.raw))) {
      if (parent?.type === 'TaggedTemplateExpression') return;
      const inner = [];
      for (const e of node.expressions) inner.push(...findUnitsIn(code, e));
      out.push({ start: node.start, end: node.end, kind: 'tpl', key: code.slice(node.start + 1, node.end - 1), risky: risk(node, parent, pkey, gp), inner });
      return;                                   // ${…} 里的字面量：译文里原样保留 ${…}，再单独翻里面的字面量
    }
    for (const k of Object.keys(node)) {
      if (k === 'start' || k === 'end' || k === 'type') continue;
      const v = node[k];
      if (Array.isArray(v)) for (const c of v) visit(c, node, k, parent);
      else if (v && typeof v === 'object') visit(v, node, k, parent);
    }
  };
  visit(ast, null, null, null);
  return out;
}

function risk(node, parent, pkey, gp) {
  if (!parent) return null;
  if (parent.type === 'Property' && pkey === 'key' && !parent.computed) return 'objkey';
  if (parent.type === 'SwitchCase') return 'case';
  if (parent.type === 'BinaryExpression' && /^(===|!==|==|!=|in)$/.test(parent.operator)) return 'compare';
  if (parent.type === 'MemberExpression' && pkey === 'property') return 'index';
  if (parent.type === 'CallExpression' && pkey === 'arguments' && parent.callee.type === 'MemberExpression' && RISKY_CALLS.has(parent.callee.property?.name)) return 'call:' + parent.callee.property.name;
  if (parent.type === 'CallExpression' && parent.callee.type === 'MemberExpression' && pkey === 'callee') return 'method-on';
  return null;
}

/** 把 code 里的字面量换成 dict 里的译文；没译的原样留着。返回 { code, missing } */
export function applyDict(code, dict) {
  const units = findUnits(code);
  let res = '', at = 0, missing = 0;
  for (const u of units) {
    const ar = dict[u.key];
    if (ar == null || ar === '') { missing++; continue; }
    let rep = u.kind === 'str' || u.kind === 'idkey' ? JSON.stringify(ar) : u.kind === 'member' ? (code[u.start - 1] === '?' ? '.' : '') + '[' + JSON.stringify(ar) + ']' : '`' + ar + '`';
    if (u.kind === 'tpl' && u.inner.length) rep = applyDict('(' + rep + ')', dict).code.slice(1, -1);          // ${…} 里的中文
    res += code.slice(at, u.start) + rep;
    at = u.end;
  }
  return { code: res + code.slice(at), missing, total: units.length };
}
