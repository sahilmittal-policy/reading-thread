/* Keeps reading status in step with progress.json in this repository.
   Without a token the page only reads the file. With one, it also commits changes.
   Margin notes are never included. */
const Sync = (() => {
  const KEY = 'reading-thread-token', FILE = 'progress.json', OK = ['To read', 'Reading', 'Read'];
  const host = location.hostname.match(/^([^.]+)\.github\.io$/);
  const meta = document.querySelector('meta[name=repo]').content.split('/');
  const owner = host ? host[1] : meta[0];
  const name = (host && location.pathname.split('/')[1]) || meta[1];
  const api = `https://api.github.com/repos/${owner}/${name}/contents/${FILE}`;
  let app, timer = 0, chain = Promise.resolve(), last = 'Not connected. Changes stay in this browser.';

  const token = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };
  const tell = t => { last = t; app?.tell(t); };
  const fail = (code) => Object.assign(new Error('sync'), { code });

  async function call(tok, body) {
    const r = await fetch(api, {
      method: body ? 'PUT' : 'GET', cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + tok },
      body: body && JSON.stringify(body)
    });
    if (!r.ok) throw fail(r.status);
    return r.json();
  }

  async function read(tok) {
    if (!tok) {
      const r = await fetch(FILE, { cache: 'no-store' });
      if (!r.ok) throw fail(r.status);
      return { books: (await r.json()).books || {} };
    }
    const f = await call(tok);
    return { sha: f.sha, books: JSON.parse(atob(f.content.replace(/\s/g, ''))).books || {} };
  }

  /* The later change to a book wins, whichever side it is on. */
  async function run(tok, force) {
    for (let go = 0; ; go++) {
      const far = await read(tok), near = app.get(), take = {}, books = { ...far.books };
      let changed = 0;
      for (const id of app.ids) {
        const a = near[id], b = far.books[id], ta = a?.at || 0, tb = b?.at || 0;
        if (tb > ta && OK.includes(b.status)) take[id] = { status: b.status, at: tb };
        else if (ta > tb) { books[id] = { status: a.status, at: ta }; if (a.status !== b?.status || !b) changed++; }
      }
      app.apply(take);
      if (!tok || !(changed || force)) return changed;
      const text = JSON.stringify({ books }, null, 1) + '\n';
      try {
        await call(tok, { message: changed ? `Reading progress: ${changed} book${changed > 1 ? 's' : ''}` : 'Connect a browser', content: btoa(text), sha: far.sha });
        return 0;
      } catch (e) { if (e.code !== 409 || go > 2) throw e; }
    }
  }

  const why = e => ({
    401: 'GitHub did not accept the token. It may have expired. Make a new one and connect again.',
    403: 'The token cannot write to this repository. Give it Contents: read and write.',
    404: `The token cannot reach ${owner}/${name}. Check which repository it covers.`
  })[e.code] || 'GitHub could not be reached. Your changes are safe in this browser and will be sent next time.';

  function now(force, tok = token()) {
    clearTimeout(timer); timer = 0;
    return chain = chain.then(async () => {
      if (tok) tell('Syncing');
      try {
        const left = await run(tok, force === 'connect');
        tell(tok ? 'Synced at ' + new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
          : left ? `Not connected. ${left} change${left > 1 ? 's are' : ' is'} only in this browser.` : 'Not connected. Changes stay in this browser.');
        return true;
      } catch (e) { tell(tok ? why(e) : 'Not connected. Changes stay in this browser.'); return false; }
    });
  }

  return {
    init(a) { app = a; now(); },
    changed() { if (!token()) return tell('Saved in this browser'); tell('Saving'); clearTimeout(timer); timer = setTimeout(now, 2000); },
    async connect(tok) {
      const ok = await now('connect', tok);
      if (ok) try { localStorage.setItem(KEY, tok); } catch { return false; }
      return ok;
    },
    off() { try { localStorage.removeItem(KEY); } catch {} last = 'Not connected. Changes stay in this browser.'; },
    now: () => now(), on: () => !!token(), status: () => last, repo: () => `${owner}/${name}`,
    tokenURL: () => 'https://github.com/settings/personal-access-tokens/new?name=Reading+thread&contents=write&expires_in=366&target_name=' + owner,
    _wake() { if (app && (timer || document.visibilityState === 'visible')) now(); }
  };
})();
document.addEventListener('visibilitychange', () => Sync._wake());
