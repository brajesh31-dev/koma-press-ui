export const translations = {
  en: {
    direction: 'ltr',
    title: 'The lantern ferry',
    station: 'Harbor dispatch',
    departure: 'Last sailing',
    body: 'The harbor lantern turns red as the ferry slips away from the stone pier.',
    time: '23:40',
    image: 'A lantern-lit ferry at a stone harbor beneath a red moon'
  },
  ja: {
    direction: 'ltr',
    title: '灯りの渡し舟',
    station: '港だより',
    departure: '最終便',
    body: '渡し舟が石造りの桟橋を離れると、港の灯りが赤く変わる。',
    time: '23:40',
    image: '赤い月の下、石造りの波止場に浮かぶ灯りのともった渡し舟'
  },
  ar: {
    direction: 'rtl',
    title: 'عبّارة الفوانيس',
    station: 'أخبار المرفأ',
    departure: 'الرحلة الأخيرة',
    body: 'يتحوّل ضوء المرفأ إلى الأحمر بينما تبتعد العبّارة عن الرصيف الحجري.',
    time: '٢٣:٤٠',
    image: 'عبّارة مضاءة بالفوانيس عند رصيف حجري تحت قمر أحمر'
  }
};

export function mountLanguageSelector(form) {
  const select = form.elements.language;
  const preview = form.querySelector('.dispatch');
  const image = preview.querySelector('img');
  const fields = preview.querySelectorAll('[data-message]');

  function render(code) {
    const messages = translations[code];
    if (!messages) return;
    preview.lang = code;
    preview.dir = messages.direction;
    fields.forEach(field => {
      field.textContent = messages[field.dataset.message];
    });
    image.alt = messages.image;
  }

  select.addEventListener('change', () => render(select.value));
  form.addEventListener('reset', () => {
    const option = Array.from(select.options).find(item => item.defaultSelected);
    render(option ? option.value : select.options[0].value);
  });
  render(select.value);
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-language-selector]').forEach(mountLanguageSelector);
}
