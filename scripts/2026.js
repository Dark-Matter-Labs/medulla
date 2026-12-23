{
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)],
    root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    mix = (a, b, t) => a + (b - a) * t,
    smooth = (t) => t * t * (3 - 2 * t);
  /* reveal: photos open, text rises */
  if (!calm) {
    $$(
      'h2,h3,.sub,.read>p,.t,.dots li,.made li,.cols>div,.rline li,.cbf li,.apps li,.org>div,.wr>div,.ritual li,.jan,.month .mk,.new',
    ).forEach((e) => {
      if (!e.closest('.jan') || e.matches('.jan')) e.classList.add('up');
    });
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es)
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
      },
      { rootMargin: '0px 0px -9% 0px', threshold: 0.06 },
    );
    $$('.f,.up').forEach((e) => io.observe(e));
    $$('.say').forEach((p) => {
      const t = p.textContent.trim().split(/\s+/);
      p.textContent = '';
      t.forEach((x, i) => {
        const s = document.createElement('span');
        s.textContent = x;
        p.append(s, i < t.length - 1 ? ' ' : '');
      });
    });
  }
  const says = $$('.say').map((p) => ({ p, s: $$('span', p) })),
    grow = $('.grow'),
    gal = $('.gal'),
    track = $('.track'),
    rise = $('.rise'),
    riseI = $('.rise .sph'),
    bar = $('.progress'),
    chap = $('.chap'),
    shade = $('.moon i'),
    orb = $('.orb'),
    orbI = $('.orb i'),
    qs = $$('.q12 li'),
    ncap = $('#ncap');
  const darks = $$('.dark'),
    jl = $('.jl'),
    mos = $$('.month'),
    names = $$('.month .mk b'),
    lines = $$('.jl path'),
    head = $('.jhead');
  let pts = [],
    marks = [],
    drawn = 0;
  const wide = matchMedia('(min-width:961px)');
  let vh = innerHeight,
    over = 0;
  function measure() {
    vh = innerHeight;
    if (!calm && wide.matches) {
      over = Math.max(0, track.scrollWidth - innerWidth);
      gal.style.height = over + vh + 'px';
    } else {
      over = 0;
      gal.style.height = '';
      track.style.transform = '';
    }
    buildLine();
    tick();
  }
  let q = false;
  function tick() {
    if (!q) {
      q = true;
      requestAnimationFrame(draw);
    }
  }
  const vis = (r) => r.bottom > -vh * 0.2 && r.top < vh * 1.2;
  function draw() {
    q = false;
    const y = scrollY,
      h = root.scrollHeight - vh;
    bar.style.transform = `scaleX(${h > 0 ? clamp(y / h) : 0})`;
    chap.classList.toggle('in', y > vh * 0.9);
    chap.classList.toggle(
      'night',
      darks.some((d) => {
        const r = d.getBoundingClientRect();
        return r.top < 30 && r.bottom > 30;
      }),
    );
    const nr = $('#nights .ng').getBoundingClientRect();
    if (!calm) {
      let r = grow.getBoundingClientRect();
      if (vis(r)) grow.style.transform = `scale(${mix(0.7, 1, smooth(clamp((vh - r.top) / (vh * 0.85))))})`;
      for (const { p, s } of says) {
        const r = p.getBoundingClientRect();
        if (!vis(r)) continue;
        const t = clamp((vh * 0.86 - r.top) / (vh * 0.46 + r.height * 0.55));
        s.forEach((w, i) => w.style.setProperty('--o', mix(0.3, 1, clamp(t * (s.length + 5) - i, 0, 5) / 5).toFixed(2)));
      }
      if (over) {
        r = gal.getBoundingClientRect();
        if (vis(r)) track.style.transform = `translate3d(${-over * clamp(-r.top / (r.height - vh))}px,0,0)`;
      }
      r = rise.getBoundingClientRect();
      if (vis(r)) riseI.style.transform = `translateY(${(1 - smooth(clamp((vh - r.top) / Math.min(r.height, vh)))) * 46}%)`;
    }
    /* Wrapped: the sun becomes a moon on its way up the screen */
    if (!calm) {
      const r = orb.getBoundingClientRect();
      if (vis(r)) orbI.style.translate = `${mix(112, 38, smooth(clamp((vh * 0.75 - r.top) / (vh * 0.65))))}% 0`;
    }
    if (!calm) {
      const r = jl.getBoundingClientRect();
      if (vis(r)) drawLine(vh * 0.62 - r.top);
    }
    if (vis(nr)) {
      let k = 0;
      qs.forEach((l, i) => {
        if (l.getBoundingClientRect().top < vh * 0.62) k = i;
      });
      const a = qs[k].getBoundingClientRect(),
        f = clamp((vh * 0.62 - a.top) / Math.max(a.height + 90, 1)),
        t = clamp((k + (calm ? 0 : f) + 0.6) / 12);
      shade.style.translate = `${mix(12, 112, t)}% 0`;
      ncap.textContent = 'Night ' + (k + 1) + ' of 12';
    }
  }
  /* journey: one line runs beside the months and draws a figure on its way to each next one */
  const PI = Math.PI,
    along = (P) => (u) => {
      let i = 1;
      while (i < P.length - 1 && P[i][0] < u) i++;
      const a = P[i - 1],
        b = P[i];
      return [u, mix(a[1], b[1], clamp((u - a[0]) / (b[0] - a[0] || 1)))];
    };
  const trace = (P) => {
    const L = [0];
    for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], (P[i][1] - P[i - 1][1]) * 0.14));
    return (u) => {
      const d = u * L[L.length - 1];
      let i = 1;
      while (i < P.length - 1 && L[i] < d) i++;
      const t = clamp((d - L[i - 1]) / (L[i] - L[i - 1] || 1));
      return [mix(P[i - 1][0], P[i][0], t), mix(P[i - 1][1], P[i][1], t)];
    };
  };
  const arc = (x, y, r, a, b, f = () => 1, w = 0.14) =>
    Array.from({ length: 97 }, (_, i) => {
      const t = mix(a, b, i / 96),
        k = r * f(t);
      return [x + w * k * Math.cos(t), y + k * Math.sin(t)];
    });
  /* a tilted can, water falling from its rose, three plants, each taller than the last */
  const tilt = ([x, y]) => [0.27 + 0.15 * (x * Math.cos(0.4) - y * Math.sin(0.4)), -0.4 + x * Math.sin(0.4) + y * Math.cos(0.4)];
  const can = [
    ...arc(-0.42, 0, 0.3, PI, PI * 1.5, () => 1, 1),
    [-0.42, -0.38],
    [0.42, -0.38],
    [0.42, 0.38],
    [-0.42, 0.38],
    ...arc(-0.42, 0, 0.3, PI / 2, PI, () => 1, 1),
    ...arc(-0.42, 0, 0.3, PI, PI / 2, () => 1, 1),
    [-0.42, 0.38],
    [0.42, 0.38],
    [0.42, 0.28],
    [1.2, -0.47],
    [1.12, -0.56],
    [0.42, 0.04],
    [1.12, -0.56],
    [1.05, -0.64],
    [1.28, -0.38],
  ].map(tilt);
  const fall = ([x, y], X, Y) => Array.from({ length: 25 }, (_, i) => [mix(x, X, i / 24), mix(y, Y, (i / 24) ** 2)]),
    there = (P) => [...P, ...[...P].reverse()];
  const leaf = (x, y, a, L) =>
    Array.from({ length: 33 }, (_, i) => {
      const t = i < 17 ? i / 16 : (32 - i) / 16,
        o = (i < 17 ? 1 : -1) * 0.24 * L * Math.sin(PI * t);
      return [x + 0.14 * (t * L * Math.cos(a) - o * Math.sin(a)), y + t * L * Math.sin(a) + o * Math.cos(a)];
    });
  const plant = (x, h, L) => [
    [x, 0.8],
    [x, 0.8 - h * 0.45],
    ...leaf(x, 0.8 - h * 0.45, -PI * 0.8, L),
    ...leaf(x, 0.8 - h * 0.45, -PI * 0.2, L),
    [x, 0.8 - h],
    ...leaf(x, 0.8 - h, -PI / 2, L),
    [x, 0.8],
  ];
  const FIG = [
    trace([
      [0, 0],
      ...arc(0.37, 0, 0.5, PI, 4 * PI),
      [0.62, 0],
      [0.62, 0.42],
      [0.645, 0.42],
      [0.645, 0.2],
      [0.67, 0.2],
      [0.67, 0.42],
      [0.695, 0.42],
      [0.695, 0],
      [1, 0],
    ]) /* June: the key */,
    trace([
      [0, can[0][1]],
      ...can,
      ...there(fall(tilt([1.28, -0.38]), 0.505, 0.25)),
      ...there(fall(tilt([1.17, -0.51]), 0.55, 0.1)),
      ...fall(tilt([1.05, -0.64]), 0.61, 0.8),
      ...plant(0.54, 0.3, 0.24),
      ...plant(0.68, 0.6, 0.36),
      ...plant(0.82, 0.95, 0.42),
      [1, 0.8],
    ]) /* July: watering the plants */,
    trace([
      [0, 0.8],
      [0.2, 0.8],
      [0.2, -0.5],
      [0.2, 0.1],
      [0.27, 0.1],
      [0.27, 0.8],
      [0.34, 0.8],
      [0.34, -0.15],
      [0.31, -0.15],
      [0.69, -0.15],
      [0.66, -0.15],
      [0.66, 0.8],
      [0.73, 0.8],
      [0.73, 0.1],
      [0.8, 0.1],
      [0.8, -0.5],
      [0.8, 0.8],
      [1, 0.8],
    ]) /* August: the long table */,
    along([
      [0, 0.8],
      [0.14, 0.8],
      [0.32, -0.2],
      [0.4, 0.1],
      [0.58, -1],
      [0.7, -0.1],
      [0.77, -0.35],
      [0.9, 0.8],
      [1, 0.8],
    ]) /* September: the mountain */,
    (u) => [u, 0.95 * Math.sin(28 * PI * u) * Math.sin(PI * u) ** 1.5] /* October: a sound wave */,
    trace([
      [0, 0.9],
      [0.485, 0.9],
      ...arc(0.5, -0.3, 0.52, PI / 2 + 0.2, PI * 2.5 - 0.2, (t) => 1 + 0.16 * Math.abs(Math.sin(4.5 * t)), 0.2),
      [0.515, 0.9],
      [1, 0.9],
    ]) /* November: the maple in the courtyard */,
    trace([
      [0, 0.8],
      [0.25, 0.8],
      [0.25, 0],
      [0.31, 0],
      [0.31, -0.5],
      [0.61, -0.5],
      [0.61, 0.35],
      [0.31, 0.35],
      [0.61, 0.35],
      [0.61, 0],
      [0.67, 0],
      [0.67, 0.8],
      ...arc(0.81, 0.42, 0.38, PI / 2, PI * 1.5 - 0.35),
      [0.792, -0.2],
      [0.828, -0.2],
      ...arc(0.81, 0.42, 0.38, -PI / 2 + 0.35, PI / 2),
      [1, 0.8],
    ]) /* December: the sofa and the glass vase */,
  ];
  function buildLine() {
    const W = jl.clientWidth,
      X = [14, W - 14];
    let len = 0;
    pts = [];
    marks = [];
    const add = (x, y) => {
        const l = pts[pts.length - 1];
        if (l) len += Math.hypot(x - l[0], y - l[1]);
        pts.push([x, y, len]);
      },
      mark = (y) => marks.push([y, len]);
    mos.forEach((m, i) => {
      const x = X[i % 2],
        top = m.offsetTop,
        end = top + m.offsetHeight;
      if (!i) {
        const y = top + names[0].offsetHeight / 2;
        add(x, y);
        mark(y);
      }
      if (i === mos.length - 1) {
        const y = jl.clientHeight - 6;
        add(x, y);
        mark(y);
        return;
      }
      add(x, end);
      mark(end);
      const nx = X[(i + 1) % 2],
        s = nx > x ? 1 : -1,
        next = mos[i + 1].offsetTop,
        H = next - end,
        r = Math.min(26, H * 0.1),
        A = Math.min(H * 0.36, W * 0.17),
        mid = (end + next) / 2,
        F = FIG[i],
        a = mid + A * F(0)[1],
        b = mid + A * F(1)[1];
      for (let j = 0; j <= 8; j++) {
        const t = ((j / 8) * PI) / 2;
        add(x + s * r * (1 - Math.cos(t)), a - r + r * Math.sin(t));
      }
      for (let j = 1; j < 900; j++) {
        const [u, v] = F(j / 900);
        add(mix(x + s * r, nx - s * r, u), mid + A * v);
      }
      for (let j = 0; j <= 8; j++) {
        const t = ((j / 8) * PI) / 2;
        add(nx - s * r * (1 - Math.sin(t)), b + r * (1 - Math.cos(t)));
      }
      add(nx, next);
      mark(next);
    });
    const d = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
    lines.forEach((l) => l.setAttribute('d', d));
    if (calm) {
      mos.forEach((m) => m.classList.add('on'));
      head.style.display = 'none';
    }
  }
  function drawLine(Y) {
    let goal = 0;
    for (let i = 1; i < marks.length; i++) {
      const a = marks[i - 1],
        b = marks[i];
      if (Y > a[0]) goal = mix(a[1], b[1], clamp((Y - a[0]) / Math.max(b[0] - a[0], 1)));
    }
    drawn += (goal - drawn) * 0.2;
    if (Math.abs(goal - drawn) > 1) tick();
    else drawn = goal;
    const total = pts[pts.length - 1][2],
      p = pts.find((p) => p[2] >= drawn) || pts[pts.length - 1],
      l = pts[Math.max(0, pts.indexOf(p) - 1)],
      f = clamp((drawn - l[2]) / Math.max(p[2] - l[2], 0.01));
    lines[1].style.strokeDasharray = `${drawn.toFixed(1)} ${Math.ceil(total) + 20}`;
    lines[1].style.opacity = drawn > 1 ? 1 : 0;
    head.style.transform = `translate(${mix(l[0], p[0], f).toFixed(1)}px,${mix(l[1], p[1], f).toFixed(1)}px)`;
    mos.forEach((m, i) => {
      const n = m.offsetTop + names[i].offsetHeight / 2;
      m.classList.toggle('on', Y >= n);
      names[i].style.transform =
        `translateX(${((i % 2 ? 1 : -1) * (1 - smooth(clamp((Y + vh * 0.38 - m.offsetTop) / (vh * 0.3)))) * (wide.matches ? 26 : 10)).toFixed(2)}vw)`;
    });
  }
  new ResizeObserver(() => {
    buildLine();
    tick();
  }).observe(jl);
  const links = $$('.chap a'),
    ch = new IntersectionObserver(
      (es) => {
        for (const e of es)
          if (e.isIntersecting)
            links.forEach((a) => {
              const on = a.getAttribute('href') === '#' + e.target.id;
              a.classList.toggle('on', on);
              if (on) {
                a.setAttribute('aria-current', 'true');
                chap.scrollTo({ left: a.offsetLeft - (chap.clientWidth - a.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
              } else a.removeAttribute('aria-current');
            });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
  $$('section[id]').forEach((s) => ch.observe(s));
  addEventListener('scroll', tick, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  document.fonts?.ready.then(measure);
  measure();
}
/* the poster building as a liquid: calm for a while, then it melts and settles again; scrolling away melts it too */
{
  const box = document.querySelector('.house');
  if (box && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const im = new Image();
    im.onload = () => {
      try {
        const c = document.createElement('canvas'),
          g = c.getContext('webgl', { premultipliedAlpha: true, alpha: true });
        if (!g) return;
        const V = 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
        const F = `precision highp float;varying vec2 u;uniform sampler2D t;uniform float a,s,px;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return .6*n(p)+.3*n(p*2.1+7.)+.1*n(p*4.3+3.);}
float q(vec2 p){return (p.x<0.||p.y<0.||p.x>1.||p.y>1.)?0.:texture2D(t,p).a;}
void main(){float w=a*(.65+.7*n(u*2.2+3.));
vec2 d=vec2(fb(u*vec2(4.5,3.)+vec2(0.,-s*.22))-.5,fb(u*vec2(3.5,4.)+vec2(9.,-s*.18))-.5);
float drip=pow(n(vec2(u.x*26.,2.)),2.2)+.5*n(vec2(u.x*9.,5.));
vec2 v=u+d*w*.11-vec2(0.,drip*w*.085);
float r=w*.0105,m=q(v)*2.,k=2.;for(int i=0;i<12;i++){float b=float(i)*2.39996,e=sqrt((float(i)+.5)/12.)*r;m+=q(v+vec2(cos(b),sin(b)*1.5)*e);k+=1.;}m/=k;
float soft=mix(.42,.07+px*2.,smoothstep(0.,.25,w));float o=smoothstep(.5-soft,.5+soft,m);
vec3 col=mix(vec3(1.,.839,.518),vec3(1.,.714,.184),clamp(u.x*.8+u.y*.25,0.,1.));
float edge=smoothstep(.5,.95,m);col=mix(col,mix(col*vec3(.97,.9,.72),col,edge),smoothstep(.1,.6,w));gl_FragColor=vec4(col*o,o);}`;
        const sh = (y, x) => {
            const o = g.createShader(y);
            g.shaderSource(o, x);
            g.compileShader(o);
            if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw g.getShaderInfoLog(o);
            return o;
          },
          P = g.createProgram();
        g.attachShader(P, sh(g.VERTEX_SHADER, V));
        g.attachShader(P, sh(g.FRAGMENT_SHADER, F));
        g.linkProgram(P);
        g.useProgram(P);
        g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
        g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
        const l = g.getAttribLocation(P, 'p');
        g.enableVertexAttribArray(l);
        g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0);
        g.bindTexture(g.TEXTURE_2D, g.createTexture());
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
        for (const [k, v] of [
          [g.TEXTURE_MIN_FILTER, g.LINEAR],
          [g.TEXTURE_MAG_FILTER, g.LINEAR],
          [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE],
          [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE],
        ])
          g.texParameteri(g.TEXTURE_2D, k, v);
        const U = (k) => g.getUniformLocation(P, k),
          ua = U('a'),
          us = U('s'),
          up = U('px');
        const fit = () => {
          const r = Math.min(devicePixelRatio || 1, 1.75);
          c.width = Math.max(1, Math.round(box.clientWidth * r));
          c.height = Math.max(1, Math.round(box.clientHeight * r));
          g.viewport(0, 0, c.width, c.height);
          last = -1;
        };
        let last = -1,
          on = false,
          raf = 0;
        const E = (t) => t * t * (3 - 2 * t),
          C = (v) => Math.min(1, Math.max(0, v)),
          T = 15;
        /* one round: 0-4.5 s settling, calm until 11 s, then melting again */
        const wave = (t) => {
          t %= T;
          return t < 4.5 ? 1 - E(t / 4.5) : t < 11 ? 0 : E((t - 11) / 4);
        };
        const t0 = performance.now();
        const draw = (now) => {
          raf = 0;
          if (!on) return;
          const t = (now - t0) / 1000,
            a = Math.max(wave(t), E(C((scrollY / innerHeight) * 1.15 - 0.12)));
          if (a > 0 || last !== 0) {
            g.uniform1f(ua, a);
            g.uniform1f(us, t);
            g.uniform1f(up, 1 / c.width);
            g.clearColor(0, 0, 0, 0);
            g.clear(g.COLOR_BUFFER_BIT);
            g.drawArrays(g.TRIANGLES, 0, 3);
            last = a;
          }
          raf = requestAnimationFrame(draw);
        };
        box.append(c);
        fit();
        box.classList.add('gl');
        addEventListener('resize', fit);
        c.addEventListener('webglcontextlost', () => {
          on = false;
          box.classList.remove('gl');
          c.remove();
        });
        new IntersectionObserver((e) => {
          on = e[e.length - 1].isIntersecting;
          if (on && !raf) raf = requestAnimationFrame(draw);
        }).observe(box);
      } catch (e) {
        box.classList.remove('gl');
      }
    };
    im.crossOrigin = 'anonymous';
    im.src = '/assets/images/2026/house-print.webp';
  }
}
