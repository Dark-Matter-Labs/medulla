{
  const KEY = 'medulla-raunaechte-card-2026';
  const MAIL = 'hello@medulla.city';
  const N = [
    [
      '24/25 Dec',
      'Ordinary days',
      'What makes Medulla a place you can return to on an ordinary day? What would we need to preserve on a difficult one?',
    ],
    ['25/26 Dec', 'Threads', 'Whose perspective or work unexpectedly became part of your own this year?'],
    ['26/27 Dec', 'The kitchen', 'What everyday acts of care keep our shared place alive? How might we share them more fairly?'],
    [
      '27/28 Dec',
      'Cascades',
      'Heat, water, power, trust: where did you notice one strain spilling into another this year? What might have interrupted that sequence?',
    ],
    ['28/29 Dec', 'Repair', 'Where has something between us been strained, and what would make repair and a new beginning possible?'],
    [
      '29/30 Dec',
      'Able to act',
      'When something breaks, who has the knowledge, authority and means to respond? What could we change so more people are able to act?',
    ],
    ['30/31 Dec', 'Listening', 'What have you noticed about the living world around Medulla that we seldom make time to attend to?'],
    ['31 Dec/1 Jan', 'Shared infrastructure', 'What do you rely on at Medulla that you notice only when it fails? Who keeps it working?'],
    [
      '1/2 Jan',
      'Altitude',
      'From Teufelsberg, Medulla is one building among thousands. What could we share with other places, and what might we learn from them?',
    ],
    [
      '2/3 Jan',
      'Rehearsing the future',
      'Which situation would you like us to practise responding to together, before circumstances demand it?',
    ],
    ['3/4 Jan', 'Invisible work', 'Whose care made your year possible? What part of that work could you help to carry?'],
    ['4/5 Jan', 'Vitality', 'What would allow those who sustain Medulla to rest and have enough time for their own lives?'],
  ];
  const IDEAS = [
    'For a heatwave…',
    'For when the power goes out…',
    'For water and shade…',
    'For trust between us…',
    'For who carries what…',
    'For how we decide…',
    'For the courtyard and what grows there…',
    'For the neighbourhood…',
    "For Berlin's institutions…",
    'For our financial stability…',
    'For newcomers…',
    'For rest…',
    'For you within all this…',
  ];
  const STR = ['The building', 'The people', 'Routines and decisions', 'The city', 'The living world', 'You'];

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const blank = () => ({ wish: '', strands: [], night: '', ans: '', name: '' });
  let S = blank();

  const P = [-90, -30, 30, 90, 150, 210].map((a) => [260 + 115 * Math.cos((a * Math.PI) / 180), 160 + 115 * Math.sin((a * Math.PI) / 180)]);
  const LAB = [
    [0, -26, 'middle'],
    [22, 5, 'start'],
    [22, -4, 'start'],
    [0, 36, 'middle'],
    [-22, 5, 'end'],
    [-22, 5, 'end'],
  ];
  function web(on) {
    const sel = (i) => !on || on.includes(i);
    let l = '',
      n = '',
      t = '';
    for (let i = 0; i < 6; i++)
      for (let j = i + 1; j < 6; j++) {
        const both = on && on.includes(i) && on.includes(j);
        l +=
          '<line x1="' +
          P[i][0].toFixed(1) +
          '" y1="' +
          P[i][1].toFixed(1) +
          '" x2="' +
          P[j][0].toFixed(1) +
          '" y2="' +
          P[j][1].toFixed(1) +
          '" stroke="#000" stroke-width="' +
          (both ? 2.4 : 1.2) +
          '" opacity="' +
          (!on ? 0.5 : both ? 0.9 : 0.18) +
          '"/>';
      }
    P.forEach(([x, y], i) => {
      const fill = !sel(i) ? '#fff' : i === 5 ? '#000' : '#FFB62F';
      n +=
        '<circle cx="' +
        x.toFixed(1) +
        '" cy="' +
        y.toFixed(1) +
        '" r="13" fill="' +
        fill +
        '" stroke="#000" stroke-width="1.5" opacity="' +
        (sel(i) ? 1 : 0.5) +
        '"/>';
      const [dx, dy, anc] = LAB[i];
      const tx = (x + dx).toFixed(1),
        ty = (y + dy).toFixed(1);
      const label = i === 2 ? 'Routines and<tspan x="' + tx + '" dy="19">decisions</tspan>' : STR[i];
      t += '<text x="' + tx + '" y="' + ty + '" text-anchor="' + anc + '" opacity="' + (sel(i) ? 1 : 0.45) + '">' + label + '</text>';
    });
    return l + n + '<g font-family="Instrument Sans, Arial, sans-serif" font-size="16" font-weight="600" fill="#000">' + t + '</g>';
  }

  const t0 = new Date();
  const k = Math.round((new Date(t0.getFullYear(), t0.getMonth(), t0.getDate()) - new Date(2026, 11, 24)) / 864e5);
  $('status').textContent =
    k < 0
      ? 'The first night is 24 December. Write your thirteen wishes before you go offline.'
      : k <= 11
        ? 'Tonight is night ' + (k + 1) + ' of 12.'
        : k === 12
          ? 'The twelve nights are over. Tomorrow, 6 January, open your last slip.'
          : 'The twelve nights are over. Open your last slip and make your card below.';

  $('net').innerHTML = web(null);
  $('ideas').innerHTML = IDEAS.map((s) => '<li>' + esc(s) + '</li>').join('');
  $('ql').innerHTML = N.map(
    (n, i) =>
      '<li><div class="when"><b>Night ' +
      (i + 1) +
      '</b><span>' +
      n[0] +
      '</span></div><h3>' +
      n[1] +
      '</h3><p class="q">' +
      n[2] +
      '</p></li>',
  ).join('');
  $('chips').innerHTML = STR.map((s, i) => '<label><input type="checkbox" id="s' + i + '" data-s="' + i + '">' + s + '</label>').join('');
  $('night').innerHTML =
    '<option value="">Choose a night</option>' +
    N.map((n, i) => '<option value="' + i + '">Night ' + (i + 1) + ': ' + n[1] + '</option>').join('');

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
  }
  function load() {
    let o = null;
    try {
      o = JSON.parse(localStorage.getItem(KEY) || 'null');
    } catch (e) {}
    if (!o || typeof o.wish !== 'string') return;
    S = {
      ...blank(),
      ...o,
      strands: Array.isArray(o.strands) ? o.strands.filter((i) => i >= 0 && i < 6) : [],
      night: N[o.night] ? o.night : '',
    };
  }

  function text() {
    const L = [
      'What I will bring to life at Medulla',
      'Raunächte 2026/27' + (S.name.trim() ? ' · ' + S.name.trim() : ''),
      '',
      'The promise I make, with others:',
      S.wish.trim() || '(not written yet)',
    ];
    if (S.strands.length)
      L.push(
        '',
        'It touches: ' +
          S.strands
            .slice()
            .sort()
            .map((i) => STR[i])
            .join(', '),
      );
    if (S.night !== '') {
      const n = N[+S.night];
      L.push('', 'The question that stayed with me (night ' + (+S.night + 1) + ', ' + n[1] + '):', n[2]);
      if (S.ans.trim()) L.push(S.ans.trim());
    }
    return L.join('\n');
  }

  function card() {
    const w = S.wish.trim();
    $('kept').textContent = w || 'Your wish appears here.';
    $('kept').classList.toggle('empty', !w);
    $('cnet').innerHTML = web(S.strands.length ? S.strands : null);
    $('cnet').setAttribute(
      'aria-label',
      S.strands.length
        ? 'It touches: ' +
            S.strands
              .slice()
              .sort()
              .map((i) => STR[i])
              .join(', ')
        : 'Nothing chosen yet',
    );
    const hasN = S.night !== '';
    $('stay').hidden = !hasN;
    if (hasN) {
      $('sq').textContent = N[+S.night][2];
      $('sa').textContent = S.ans.trim();
    }
    $('by').textContent = S.name.trim() ? '— ' + S.name.trim() : '';
    $('mail').href =
      'mailto:' + MAIL + '?subject=' + encodeURIComponent('What I will bring to life at Medulla') + '&body=' + encodeURIComponent(text());
  }

  function fill() {
    $('wish').value = S.wish;
    $('ans').value = S.ans;
    $('nm').value = S.name;
    $('night').value = S.night;
    STR.forEach((_, i) => {
      $('s' + i).checked = S.strands.includes(i);
    });
  }

  function copyText(s, msgEl, fbEl, ok) {
    const fb = () => {
      fbEl.innerHTML = '<textarea class="fb" readonly aria-label="Text to copy"></textarea>';
      const ta = fbEl.firstChild;
      ta.value = s;
      ta.focus();
      ta.select();
      msgEl.textContent = 'Copying is blocked here. The text is selected below: copy it with your keyboard.';
    };
    try {
      navigator.clipboard.writeText(s).then(() => {
        msgEl.textContent = ok;
        fbEl.innerHTML = '';
      }, fb);
    } catch (e) {
      fb();
    }
  }

  async function send(button) {
    const msg = $('msg');
    if (!S.wish.trim()) {
      msg.textContent = 'Write the wish on your last slip first.';
      $('wish').focus();
      return;
    }
    const name = S.name.trim();
    const body = new URLSearchParams({
      'form-name': 'twelve-nights',
      'bot-field': document.forms['twelve-nights'].elements['bot-field'].value,
      subject: 'Twelve nights card' + (name ? ' from ' + name : ''),
      Name: name || '—',
      Card: text(),
    });
    button.disabled = true;
    msg.textContent = 'Sending…';
    try {
      const response = await fetch('/', { method: 'POST', body });
      if (!response.ok) throw new Error('Netlify Forms responded ' + response.status);
      msg.textContent = 'Sent. Thank you for sharing your promise.';
    } catch (error) {
      console.error('Twelve nights card failed:', error);
      msg.textContent = 'We couldn’t send your card. Please use the email link below instead.';
    } finally {
      button.disabled = false;
    }
  }

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.id === 'wish') S.wish = el.value;
    else if (el.id === 'ans') S.ans = el.value;
    else if (el.id === 'nm') S.name = el.value;
    else if (el.id === 'night') S.night = el.value;
    else if (el.dataset.s != null) {
      const i = +el.dataset.s;
      S.strands = el.checked ? [...new Set([...S.strands, i])] : S.strands.filter((x) => x !== i);
    } else return;
    save();
    card();
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'copy') copyText(text(), $('msg'), $('fbz'), 'Copied. Paste it wherever you like.');
    if (b.dataset.act === 'send') send(b);
    if (b.dataset.act === 'copyq')
      copyText(
        'Twelve nights for Medulla · questions\n\n' +
          N.map((n, i) => 'Night ' + (i + 1) + ' (' + n[0] + ') · ' + n[1] + '\n' + n[2]).join('\n\n'),
        $('qmsg'),
        $('qfb'),
        'Copied. Paste them into a note or onto a card.',
      );
  });

  load();
  fill();
  card();
}
