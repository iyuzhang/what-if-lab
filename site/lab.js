(() => {
  const find = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);
  const english = new URLSearchParams(location.search).get('lang') === 'en';
  const film = find('video');

  setLanguage();
  wireFilm();
  loadExperiment().catch(showFallback);

  function setLanguage() {
    if (!english) return;
    document.documentElement.lang = 'en';
    document.title = 'Borrowed Daylight · What If Lab';
    all('[data-en]').forEach(item => { item.textContent = item.dataset.en; });
    find('.lang').textContent = '中文';
    find('.lang').lang = 'zh-Hans';
    find('.lang').href = './';
    find('[data-guide]').href = find('[data-guide]').href.replace('BUILD.md', 'BUILD.en.md');
    find('track').default = true;
    if (film.textTracks.length) film.textTracks[0].mode = 'showing';
  }

  function wireFilm() {
    const buttons = Array.from(all('[data-start]'));
    buttons.forEach(button => button.addEventListener('click', () => {
      film.currentTime = Number(button.dataset.start);
      film.play().catch(() => film.focus());
    }));
    film.addEventListener('timeupdate', () => {
      buttons.forEach((button, i) => {
        const limit = buttons[i+1] ? Number(buttons[i+1].dataset.start) : Infinity;
        const selected = Number(button.dataset.start) <= film.currentTime && film.currentTime < limit;
        button.classList.toggle('active', selected);
      });
    });
  }

  async function loadExperiment() {
    const res = await fetch('ideas/001-solar-cinema/kit/whale.txt');
    if (!res.ok) throw Error('Drawing unavailable');
    const frames = (await res.text()).trim().split(/\r?\n\r?\n/).map(frame => frame.split(/\r?\n/));
    if (frames.length !== 3 || frames.some(frame => frame.length !== 72)) throw Error('Bad frame size');
    let gap = 3;
    const input = find('#time');
    const refresh = () => draw(frames, gap, Number(input.value)/1000);
    input.addEventListener('input', refresh);
    all('[data-time]').forEach(button => button.addEventListener('click', () => {
      input.value = button.dataset.time;
      refresh();
    }));
    all('[data-gap]').forEach(button => button.addEventListener('click', () => {
      gap = Number(button.dataset.gap);
      all('[data-gap]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      refresh();
    }));
    refresh();
  }

  function draw(frames, gap, fraction) {
    const angle = fraction * Math.atan(0.4);
    const shift = gap * Math.tan(angle);
    const canvas = find('canvas');
    const ctx = canvas.getContext('2d');
    const scale = canvas.width / 158.4;
    ctx.fillStyle = '#091e1c';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = '#ffdf9e';
    const hits = [];
    frames.forEach((frame, i) => {
      const centre = (i-1)*1.2 - shift;
      const start = Math.max(-0.3, centre-0.6);
      const end = Math.min(0.3, centre+0.6);
      if (end <= start) return;
      hits.push(i+1);
      frame.forEach((row, y) => {
        for (let x=0; x<row.length; x++) {
          if (row[x] !== '#') continue;
          ctx.fillRect(((x+0.5)*3.6+start)*scale, y*1.3*scale, (end-start)*scale, 1.3*scale+0.2);
        }
      });
    });
    const minutes = Math.round(720 + 720*angle/Math.PI);
    const clock = Math.floor(minutes/60) + ':' + String(minutes%60).padStart(2,'0');
    find('#clock').value = clock;
    find('#state').textContent = (english ? 'Frame ' : '画面 ') + hits.join(' + ') + '  /  ' + shift.toFixed(2) + ' mm';
    find('#time').setAttribute('aria-valuetext', clock);
  }

  function showFallback() {
    const link = document.createElement('a');
    link.href = 'ideas/001-solar-cinema/lab/window.html';
    link.textContent = english ? 'Open the offline 3D viewer ↗' : '打开离线 3D 版 ↗';
    find('.diagram').replaceChildren(link);
    find('.settings').hidden = true;
  }
})();
