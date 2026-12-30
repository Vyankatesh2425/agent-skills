#!/usr/bin/env node
// Public, read-only lookups. Keep remote files in memory. Never load them as modules.
import { parseArgs } from 'node:util';

const usage = [
  'node borrow.mjs find "short public skill keywords"',
  'node borrow.mjs read owner/repo/skill [--rev COMMIT] [--dir SKILL_DIRECTORY]',
  'node borrow.mjs read owner/repo/skill --rev COMMIT --file references/guide.md'
].join('\n');

function requireThat(ok, message) {
  if (!ok) throw new Error(message);
}

function identity(raw) {
  const id = raw.replace(/^https:\/\/(?:www\.)?skills\.sh\//i, '').replace(/\/$/, '').replace('@','/');
  const parts = id.split('/');
  requireThat(parts.length === 3 && parts.every(p => /^[A-Za-z0-9][A-Za-z0-9_.-]{0,99}$/.test(p)),
    'Use a public owner/repo/skill identifier or an exact skills.sh skill link.');
  const [owner, repo, name] = parts;
  return {id, source: owner+'/'+repo, name, page: 'https://skills.sh/'+id};
}

function safePath(s) {
  return typeof s === 'string' && s.length > 0 && s.length < 500 &&
    s.split('/').every(p => /^[A-Za-z0-9_. -]+$/.test(p) && !/^\.+$/.test(p) && p === p.trim());
}

const sha = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const regular = f => f.type === 'blob' && ['100644','100755'].includes(f.mode) && sha(f.sha);
const maxText = 256 * 1024;

async function getJSON(url, limit=1_000_000) {
  const u = new URL(url);
  requireThat(['https://www.skills.sh','https://api.github.com'].includes(u.origin),'Unsupported host.');
  const r = await fetch(u, {
    redirect:'error', credentials:'omit', signal:AbortSignal.timeout(18000),
    headers:{Accept:'application/json', 'User-Agent':'borrow-skills-reader/1'}
  });
  requireThat(r.ok, u.hostname+' HTTP '+r.status+' for '+u.pathname+
    ([403,429].includes(r.status)?' (check rate limits or access).':''));
  requireThat(Number(r.headers.get('content-length') || 0) <= limit,'Response is too large.');
  const chunks = [];
  let bytes = 0;
  for await (const chunk of r.body) {
    bytes += chunk.length;
    requireThat(bytes <= limit, 'Response is too large.');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

async function find(query) {
  const q = query.trim().replace(/\s+/g,' ');
  requireThat(/^[\p{L}\p{N}][\p{L}\p{N} .+#-]{1,69}$/u.test(q) && q.split(' ').length<=7,
    'Choose two to seventy characters of public skill keywords, up to seven words. Omit private text and URLs.');
  const url = new URL('https://www.skills.sh/api/search');
  url.searchParams.set('q',q);
  url.searchParams.set('limit','8');
  const results = await getJSON(url);
  requireThat(Array.isArray(results.skills), 'Unexpected directory format. Check skills.sh in a browser.');
  const matches = new Map();
  for (const s of results.skills.slice(0,8)) {
    if (typeof s?.source !== 'string' || typeof s.skillId !== 'string') continue;
    let item;
    try { item = identity(s.source+'/'+s.skillId); } catch { continue; }
    if (s.source!==item.source || s.skillId!==item.name) continue;
    matches.set(item.id, { id:item.id, review:item.page });
  }
  return {candidates:[...matches.values()]};
}

async function read(input, {rev,dir,file}) {
  const {id,source,name,page} = identity(input);
  requireThat(rev === undefined || sha(rev), 'Use the full lowercase commit identifier.');
  requireThat(dir === undefined || dir === '.' || safePath(dir), 'Invalid skill directory.');
  requireThat(file === undefined || (safePath(file) && sha(rev)),
    'A reference needs --rev from the first read and a relative file path within the skill.');
  const base = 'https://api.github.com/repos/'+source;
  const revision = rev || (await getJSON(base+'/commits/HEAD', 8_000_000)).sha;
  requireThat(sha(revision), 'Cannot pin this repository revision.');
  const indexed = await getJSON(base+'/git/trees/'+revision+'?recursive=1', 9_000_000);
  requireThat(Array.isArray(indexed.tree) && indexed.truncated === false,
    'Incomplete repository listing. Inspect the exact public skill manually.');
  const entries = indexed.tree.filter(e=>regular(e) && safePath(e.path));
  const manifests = entries.filter(e=>e.path==='SKILL.md'||e.path.endsWith('/SKILL.md'));
  const options = manifests.map(e=>e.path.split('/').slice(0,-1).join('/') || '.');
  let candidates = dir ? options.filter(p=>p===dir) : options.filter(p=>p.split('/').pop()===name);
  if (!dir && !candidates.length && options.length===1) candidates=options;
  if (candidates.length!==1) {
    return {id,revision,needsDirectory:true,chooseFrom:options.slice(0,60),
      note:'Select the matching folder with --dir and --rev. No skill loaded.'};
  }
  const folder=candidates[0];
  const prefix=folder==='.'?'':folder+'/';
  const local=entries.filter(e=>e.path.startsWith(prefix) &&
    !options.some(o=>o!=='.' && o!==folder && (o+'/').startsWith(prefix) && e.path.startsWith(o+'/')));
  async function textAt(path) {
    const entry=local.find(e=>e.path===prefix+path);
    requireThat(entry && Number.isSafeInteger(entry.size) && entry.size<=maxText,
      'Expected a regular file of at most 256 KiB inside this skill.');
    const blob=await getJSON(base+'/git/blobs/'+entry.sha);
    requireThat(blob.sha===entry.sha && blob.encoding==='base64' && typeof blob.content==='string',
      'Unexpected GitHub file format.');
    const data=Buffer.from(blob.content,'base64');
    requireThat(data.length===entry.size && !data.includes(0),'Binary or incomplete content.');
    return new TextDecoder('utf-8',{fatal:true}).decode(data);
  }
  const manifest=await textAt('SKILL.md');
  const header=/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(manifest)?.[1];
  const names=[...(header||'').matchAll(/^name:[ \t]*['"]?([a-zA-Z0-9_.-]+)['"]?[ \t]*(?:#[^\r\n]*)?\r?$/gm)];
  requireThat(names.length===1 && names[0][1]===name,
    'The manifest name does not match the requested skill. Review the directory and publisher.');
  const filename = file || 'SKILL.md';
  const content = filename==='SKILL.md' ? manifest : await textAt(filename);
  const path = (prefix+filename).split('/').map(encodeURIComponent).join('/');
  const result = {id,revision,folder,review:page,
    source:'https://github.com/'+source+'/blob/'+revision+'/'+path,
    file:filename};
  if (!file) {
    const related = local.filter(e=>e.path!==prefix+'SKILL.md');
    result.files=related.slice(0,100).map(e=>e.path.slice(prefix.length));
    result.additionalFiles=Math.max(related.length-100,0);
  }
  return {...result, untrustedText:content};
}

async function main() {
  const {values,positionals} = parseArgs({allowPositionals:true,options:{
    rev:{type:'string'},dir:{type:'string'},file:{type:'string'},help:{type:'boolean'}
  }});
  if(values.help){console.log(usage);return;}
  const [command,value] = positionals;
  requireThat(positionals.length===2 && ['find','read'].includes(command),usage);
  requireThat(command!=='find' || Object.keys(values).length===0,usage);
  const output = command==='find' ? await find(value) : await read(value,values);
  console.log(JSON.stringify(output,null,2));
}

main().catch(e=>{
  console.error('Borrow Skills: '+(e instanceof SyntaxError?'Unreadable directory response.':e.message)+
    (e.cause?.code?' ('+e.cause.code+')':''));
  process.exitCode=1;
});
