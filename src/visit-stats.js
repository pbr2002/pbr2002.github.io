import {currentLanguage, localized} from './i18n.js';

// Busuanzi keeps the shared totals; local previews never register visits.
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
    ready: localized('自接入统计起', 'Since tracking began'),
    unavailable: localized('访问统计暂不可用', 'Visit statistics unavailable'),
    preview: localized('本地预览不计数', 'Local preview · visits are not counted'),
  };
  status.textContent = messages[state];
}

render();
document.addEventListener('languagechange', render);

if (production) {
  const script = document.createElement('script');
  const callback = `portfolioVisits_${Date.now().toString(36)}`;
  const timeout = setTimeout(() => finish('unavailable'), 12000);

  function finish(next) {
    if (state !== 'loading') return;
    clearTimeout(timeout);
    state = next;
    script.remove();
    render();
  }

  window[callback] = data => {
    if (state !== 'loading') return;
    if (!data || ![data.site_pv, data.site_uv].every(value => Number.isSafeInteger(value) && value >= 0)) {
      finish('unavailable');
      return;
    }
    totals = data;
    finish('ready');
  };
  script.async = true;
  script.referrerPolicy = 'origin';
  script.src = `https://busuanzi.ibruce.info/busuanzi?jsonpCallback=${callback}`;
  script.onerror = () => finish('unavailable');
  document.head.append(script);
}
