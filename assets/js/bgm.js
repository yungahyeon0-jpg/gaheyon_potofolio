/*
 * 상세 페이지 배경 음악
 * 사용법: 페이지에 <audio id="bgm" src="..." loop preload="auto"></audio> 만 넣고 이 파일을 불러오면 됩니다.
 *  - 들어오면 작은 볼륨으로 재생 시도. 브라우저가 소리 자동재생을 막으면 첫 클릭/터치/키 입력 때 시작
 *  - 오른쪽 아래 BGM 버튼으로 켜고 끔. 끈 상태는 다른 작품 페이지에서도 다시 켜기 전까지 유지
 *  - 페이지 안 영상의 소리를 켜면 배경 음악은 잠시 멈추고, 영상을 다시 음소거하거나 멈추면 이어서 재생
 *  - 유튜브 영상을 클릭하면 배경 음악을 잠시 멈춤 (유튜브 소리 상태는 알 수 없어서 클릭 기준)
 *  - 페이지에 <div class="bgm-player"></div> 를 넣으면 그 자리에 재생/일시정지 + 위치 이동 재생 바를 만듦
 */
(function () {
  var audio = document.getElementById('bgm');
  if (!audio) return;

  var KEY = 'yghBgm';
  var VOLUME = parseFloat(audio.getAttribute('data-volume')) || 0.25;

  // 버튼 만들기
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'bgm-toggle';
  btn.innerHTML = '<span class="bgm-bars" aria-hidden="true"><i></i><i></i><i></i></span><span class="bgm-label">BGM OFF</span>';
  audio.insertAdjacentElement('afterend', btn);
  var label = btn.querySelector('.bgm-label');

  // 작품 정보 위쪽 '지금 재생 중' 표시 (곡 이름은 data-title, 없으면 파일 이름)
  var title = audio.getAttribute('data-title');
  if (!title) {
    var file = decodeURIComponent((audio.getAttribute('src') || '').split('/').pop());
    title = file.replace(/\.[^.]+$/, '');
  }
  var now = null, nowState = null;
  var heroInfo = document.querySelector('.detail-hero-info');
  if (heroInfo) {
    now = document.createElement('button');
    now.type = 'button';
    now.className = 'bgm-now';
    now.innerHTML = '<span class="bgm-bars" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<span class="bgm-now-state"></span><span class="bgm-now-title"></span>';
    now.querySelector('.bgm-now-title').textContent = '♪ ' + title;
    nowState = now.querySelector('.bgm-now-state');
    heroInfo.insertBefore(now, heroInfo.firstChild);
  }

  // Music 섹션의 재생 바: <div class="bgm-player"></div> 자리에 만들어짐 (배경 음악과 같은 오디오를 조작)
  var players = [];
  function fmt(s) {
    if (!isFinite(s) || s < 0) s = 0;
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ':' + (r < 10 ? '0' : '') + r;
  }
  Array.prototype.forEach.call(document.querySelectorAll('.bgm-player'), function (box) {
    box.innerHTML =
      '<button type="button" class="bgm-player-btn"><i class="bi bi-play-fill" aria-hidden="true"></i></button>' +
      '<div class="bgm-player-main">' +
        '<div class="bgm-player-top"><span class="bgm-player-title"></span><span class="bgm-player-time">0:00 / 0:00</span></div>' +
        '<input type="range" class="bgm-player-seek" min="0" max="1000" step="1" value="0" aria-label="재생 위치">' +
      '</div>';
    box.querySelector('.bgm-player-title').textContent = title;
    var p = {
      box: box,
      btn: box.querySelector('.bgm-player-btn'),
      icon: box.querySelector('.bgm-player-btn i'),
      time: box.querySelector('.bgm-player-time'),
      seek: box.querySelector('.bgm-player-seek'),
      dragging: false
    };
    p.seek.addEventListener('input', function () {
      p.dragging = true;
      var d = audio.duration;
      if (isFinite(d)) {
        p.time.textContent = fmt(d * p.seek.value / 1000) + ' / ' + fmt(d);
        p.seek.style.setProperty('--p', (p.seek.value / 10) + '%');
      }
    });
    p.seek.addEventListener('change', function () {
      p.dragging = false;
      var d = audio.duration;
      if (isFinite(d)) audio.currentTime = d * p.seek.value / 1000;
    });
    players.push(p);
  });
  function renderProgress() {
    var d = audio.duration, t = audio.currentTime;
    players.forEach(function (p) {
      if (p.dragging) return;
      var v = isFinite(d) && d > 0 ? Math.round(t / d * 1000) : 0;
      p.seek.value = v;
      p.seek.style.setProperty('--p', (v / 10) + '%');
      p.time.textContent = fmt(t) + ' / ' + fmt(d);
    });
  }
  ['timeupdate', 'loadedmetadata', 'durationchange', 'seeked'].forEach(function (t) {
    audio.addEventListener(t, renderProgress);
  });

  var userOff = false;
  try { userOff = localStorage.getItem(KEY) === 'off'; } catch (e) {}
  audio.volume = VOLUME;

  function render() {
    var on = !audio.paused;
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', on ? '배경 음악 끄기' : '배경 음악 켜기');
    label.textContent = on ? 'BGM ON' : 'BGM OFF';
    if (now) {
      now.classList.toggle('is-on', on);
      now.setAttribute('aria-pressed', on ? 'true' : 'false');
      now.setAttribute('aria-label', (on ? '배경 음악 재생 중: ' : '배경 음악 꺼짐: ') + title + (on ? ' (누르면 끄기)' : ' (누르면 켜기)'));
      nowState.textContent = on ? 'Now Playing' : 'BGM Off';
    }
    players.forEach(function (p) {
      p.box.classList.toggle('is-on', on);
      p.icon.className = on ? 'bi bi-pause-fill' : 'bi bi-play-fill';
      p.btn.setAttribute('aria-label', on ? '일시정지' : '재생');
    });
  }
  function play() { var p = audio.play(); if (p && p.catch) p.catch(function () {}); }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  audio.addEventListener('play', render);
  audio.addEventListener('pause', render);

  function toggle(e) {
    e.stopPropagation();
    resumeAfterVideo = false;
    if (audio.paused) { userOff = false; save('on'); play(); }
    else { userOff = true; save('off'); audio.pause(); }
  }
  btn.addEventListener('click', toggle);
  if (now) now.addEventListener('click', toggle);
  players.forEach(function (p) { p.btn.addEventListener('click', toggle); });

  var GESTURES = ['click', 'touchstart', 'keydown'];
  function firstGesture(e) {
    // 버튼·재생 바 조작은 각자 직접 처리
    if (e && (btn.contains(e.target) || (now && now.contains(e.target)) ||
        (e.target.closest && e.target.closest('.bgm-player')))) return;
    GESTURES.forEach(function (t) { document.removeEventListener(t, firstGesture, true); });
    if (!userOff && audio.paused && !resumeAfterVideo) play();
  }
  if (!userOff) {
    play();
    GESTURES.forEach(function (t) { document.addEventListener(t, firstGesture, true); });
  }

  // 페이지 안 영상(팝업 영상 포함)의 소리와 겹치지 않게
  var resumeAfterVideo = false;
  function audibleVideo() {
    var vids = document.querySelectorAll('video');
    for (var i = 0; i < vids.length; i++) {
      var v = vids[i];
      if (!v.paused && !v.muted && v.volume > 0) return true;
    }
    return false;
  }
  function checkVideos(e) {
    if (!e.target || e.target.tagName !== 'VIDEO') return;
    if (audibleVideo()) {
      if (!audio.paused) { resumeAfterVideo = true; audio.pause(); }
    } else if (resumeAfterVideo && !userOff) {
      resumeAfterVideo = false; play();
    }
  }
  ['play', 'pause', 'ended', 'volumechange', 'emptied'].forEach(function (t) {
    document.addEventListener(t, checkVideos, true);
  });

  // 유튜브 영상을 클릭하면 잠시 멈춤 (클릭하면 iframe으로 포커스가 넘어감)
  window.addEventListener('blur', function () {
    setTimeout(function () {
      var el = document.activeElement;
      if (el && el.tagName === 'IFRAME' && !audio.paused) { audio.pause(); }
    }, 0);
  });

  render();
  renderProgress();
})();
