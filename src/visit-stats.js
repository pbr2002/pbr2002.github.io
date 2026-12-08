import {currentLanguage, localized} from './i18n.js';

// The hosted Busuanzi service stores shared totals; identity stays in first-party storage.
const panel = document.querySelector('#visit-stats');
const views = document.querySelector('#total-pageviews');
const visitors = document.querySelector('#total-visitors');
const status = document.querySelector('#visit-status');
const production = location.hostname === 'pbr2002.github.io' && location.protocol === 'https:';
let state = production ? 'loading' : 'preview';
let totals;

function render() {
  panel.dataset.state = state;
  if (totals) {
    const format = new Intl.NumberFormat(currentLanguage() === 'en' ? 'en' : 'zh-CN');
    views.textContent = format.format(totals.site_pv);
    visitors.textContent = format.format(totals.site_uv);
  }
  const messages = {
    loading: localized('正在读取访问统计…', 'Loading visit statistics…'),
    ready: localized('自修正统计起 · 同一浏览器去重', 'Since tracking fix · deduplicated by browser'),
    unavailable: localized('访问统计暂不可用', 'Visit statistics unavailable'),
    preview: localized('本地预览不计数', 'Local preview · visits are not counted'),
  };
  status.textContent = messages[state];
}

render();
document.addEventListener('languagechange', render);

if (production) {
  const identityKey = 'boren-visit-identity';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  async function countVisit() {
    try {
      let identity;
      try { identity = localStorage.getItem(identityKey); } catch {}
      const headers = {'x-bsz-referer': `${location.origin}/`};
      if (identity) headers.Authorization = `Bearer ${identity}`;
      const response = await fetch('https://bsz.dusays.com/api', {
        method: 'POST',
        credentials: 'omit',
        referrerPolicy: 'origin',
        headers,
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('Statistics request failed');
      const payload = await response.json();
      const data = payload.data;
      if (payload.success !== true || !data || ![data.site_pv, data.site_uv].every(value => Number.isSafeInteger(value) && value >= 0)) {
        throw new Error('Invalid statistics response');
      }
      const nextIdentity = response.headers.get('Set-Bsz-Identity');
      if (nextIdentity) {
        try { localStorage.setItem(identityKey, nextIdentity); } catch {}
      }
      totals = data;
      state = 'ready';
    } catch {
      state = 'unavailable';
    } finally {
      clearTimeout(timeout);
      render();
    }
  }

  countVisit();
}
