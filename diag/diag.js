/* Sharp TV diagnostic (M0+M1). Strict ES5: the TV engine is unknown. */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var now = function () { return new Date().getTime(); };
  var order = [];
  var vals = {};

  function render() {
    var lines = [];
    for (var i = 0; i < order.length; i++) { lines.push(order[i] + ': ' + vals[order[i]]); }
    $('summary').textContent = lines.join('\n');
  }
  function set(k, v) {
    if (!Object.prototype.hasOwnProperty.call(vals, k)) { order.push(k); }
    vals[k] = v;
    render();
  }
  function yn(b) { return b ? 'y' : 'n'; }
  // Modern syntax is probed through Function so an old engine cannot fail to parse this file.
  function tryJs(src) { try { new Function(src)(); return true; } catch (e) { return false; } }
  function tryRun(fn) { try { return !!fn(); } catch (e) { return false; } }

  function Log(id, max) {
    var lines = [];
    return function (s) {
      lines.push(s);
      if (lines.length > max) { lines.shift(); }
      $(id).textContent = lines.join('\n');
    };
  }
  var klog = Log('klog', 12);
  var mlog = Log('mlog', 12);

  /* 1. Identity */
  set('UA', navigator.userAgent);
  set('viewport', window.innerWidth + 'x' + window.innerHeight + ' screen ' + screen.width + 'x' + screen.height +
    ' avail ' + screen.availWidth + 'x' + screen.availHeight + ' dpr ' + window.devicePixelRatio);
  set('origin', location.protocol + ' secure=' + yn(window.isSecureContext) + ' online=' + yn(navigator.onLine));

  /* 2. Language and API probes */
  set('lang', 'arrow:' + yn(tryJs('return (() => 1)()')) + ' let/const:' + yn(tryJs('let a=1;const b=2;return a+b')) +
    ' tpl:' + yn(tryJs('return `x${1}`')) + ' class:' + yn(tryJs('class A{}; return new A()')) +
    ' async:' + yn(tryJs('return (async function(){})')) + ' optchain:' + yn(tryJs('var a={};return a?.b')));
  set('api', 'Promise:' + yn(window.Promise) + ' fetch:' + yn(window.fetch) + ' AbortCtl:' + yn(window.AbortController) +
    ' URLSP:' + yn(window.URLSearchParams) + ' JSON:' + yn(window.JSON) +
    ' local:' + yn(tryRun(function () { localStorage.setItem('d', '1'); return localStorage.getItem('d') === '1'; })) +
    ' session:' + yn(tryRun(function () { sessionStorage.setItem('d', '1'); return sessionStorage.getItem('d') === '1'; })));
  var sup = window.CSS && window.CSS.supports ? function (a, b) { return b === undefined ? window.CSS.supports(a) : window.CSS.supports(a, b); } : null;
  set('css', sup ? 'flex:' + yn(tryRun(function () { return sup('display', 'flex'); })) +
    ' grid:' + yn(tryRun(function () { return sup('display', 'grid'); })) +
    ' focus-visible:' + yn(tryRun(function () { return sup('selector(:focus-visible)'); })) : 'CSS.supports missing');

  /* 3. Key log and history events */
  var navEls = document.querySelectorAll('[data-nav]');
  var navList = [];
  for (var n = 0; n < navEls.length; n++) { navList.push(navEls[n]); }
  var keyCount = 0;
  var seenKeys = {};
  var v = $('v');

  function onKey(e) {
    klog((e.type === 'keydown' ? 'v' : '^') + ' key=' + e.key + ' code=' + e.code + ' kc=' + e.keyCode + ' w=' + e.which + ' rep=' + e.repeat);
    if (e.type !== 'keydown') { return; }
    keyCount++;
    seenKeys[String(e.key) + '/' + String(e.code) + '/' + e.keyCode] = true;
    var all = [];
    for (var k in seenKeys) { if (Object.prototype.hasOwnProperty.call(seenKeys, k)) { all.push(k); } }
    set('keys', keyCount + ' presses; key/code/kc seen: ' + all.join(' '));
    focusMove(e);
    mediaKey(e);
  }
  document.addEventListener('keydown', onKey, false);
  document.addEventListener('keyup', onKey, false);

  var histN = 0;
  function evLog(name) { return function () { klog('* ' + name + ' hash=' + location.hash + ' hist=' + history.length); }; }
  window.addEventListener('popstate', evLog('popstate'), false);
  window.addEventListener('hashchange', evLog('hashchange'), false);
  window.addEventListener('pagehide', evLog('pagehide'), false);
  document.addEventListener('visibilitychange', function () { klog('* visibility ' + document.visibilityState); }, false);
  $('b-push').onclick = function () {
    histN++;
    try { history.pushState({ n: histN }, '', '#h' + histN); } catch (e) { klog('pushState failed: ' + e); }
    set('history', 'pushed ' + histN + ', length ' + history.length);
  };

  /* 4. Focus navigation: up/left = previous, down/right = next */
  function focusMove(e) {
    var step = { 38: -1, 37: -1, 40: 1, 39: 1 }[e.keyCode];
    if (!step) { return; }
    e.preventDefault();
    var i = navList.indexOf(document.activeElement);
    i = i < 0 ? 0 : Math.max(0, Math.min(navList.length - 1, i + step));
    navList[i].focus();
  }
  navList[0].focus();

  /* 5. Media capability */
  var mse = window.MediaSource || window.WebKitMediaSource;
  var caps = [
    ['h264 base', 'video/mp4; codecs="avc1.42E01E"'],
    ['h264 main', 'video/mp4; codecs="avc1.4D401F"'],
    ['h264 high', 'video/mp4; codecs="avc1.640028"'],
    ['h264+aac', 'video/mp4; codecs="avc1.4D401F, mp4a.40.2"'],
    ['aac', 'audio/mp4; codecs="mp4a.40.2"'],
    ['hevc hvc1', 'video/mp4; codecs="hvc1.1.6.L93.B0"'],
    ['hevc hev1', 'video/mp4; codecs="hev1.1.6.L93.B0"'],
    ['vp9 webm', 'video/webm; codecs="vp9"'],
    ['vp9+opus', 'video/webm; codecs="vp9, opus"'],
    ['av1', 'video/mp4; codecs="av01.0.05M.08"'],
    ['opus', 'audio/webm; codecs="opus"'],
    ['HLS', 'application/vnd.apple.mpegurl'],
    ['DASH', 'application/dash+xml']
  ];
  for (var c = 0; c < caps.length; c++) {
    var cpt = '?';
    var ms = 'n/a';
    try { cpt = v.canPlayType(caps[c][1]) || 'no'; } catch (e1) { cpt = 'err'; }
    try { if (mse && mse.isTypeSupported) { ms = mse.isTypeSupported(caps[c][1]) ? 'yes' : 'no'; } } catch (e2) { ms = 'err'; }
    set('cap ' + caps[c][0], cpt + ' / mse ' + ms);
  }
  set('media api', 'MediaSource:' + yn(mse) + ' EME:' + yn(navigator.requestMediaKeySystemAccess) +
    ' fs:' + yn(v.requestFullscreen) + ' webkitFs:' + yn(v.webkitRequestFullscreen || v.webkitEnterFullscreen));

  /* 6. Playback test */
  var cur = null;
  var t0 = 0;
  var tSeek = 0;
  var res = { mp4: null, webm: null };
  var evs = ['loadstart', 'loadedmetadata', 'canplay', 'playing', 'waiting', 'stalled', 'seeking', 'seeked', 'ended', 'error'];

  function summarize() {
    for (var k in res) {
      if (!res[k]) { continue; }
      var r = res[k];
      set('play ' + k, 'meta ' + (r.meta == null ? '-' : r.meta + 'ms ' + r.size) + ' | first-play ' + (r.play == null ? '-' : r.play + 'ms') +
        ' | seek ' + (r.seek == null ? '-' : r.seek + 'ms') + ' | err ' + (r.err == null ? '-' : r.err));
    }
  }
  function onMedia(e) {
    var t = now() - t0;
    mlog(t + 'ms ' + e.type + ' ct=' + (v.currentTime || 0).toFixed(1));
    if (!cur) { return; }
    var r = res[cur];
    if (e.type === 'loadedmetadata') { r.meta = t; r.size = v.videoWidth + 'x' + v.videoHeight + ' ' + (v.duration || 0).toFixed(1) + 's'; }
    if (e.type === 'playing' && r.play == null) { r.play = t; }
    if (e.type === 'seeking') { tSeek = now(); }
    if (e.type === 'seeked') { r.seek = now() - tSeek; }
    if (e.type === 'error') { r.err = v.error ? v.error.code + (v.error.message ? ' ' + v.error.message : '') : '?'; }
    summarize();
  }
  for (var m = 0; m < evs.length; m++) { v.addEventListener(evs[m], onMedia, false); }

  function tryPlay() {
    var p = v.play();
    if (p && p.then) { p.then(null, function (e) { mlog('play() rejected: ' + (e && e.name)); }); }
  }
  function unload() {
    cur = null;
    v.pause();
    v.removeAttribute('src');
    v.load();
  }
  function load(kind, src) {
    unload();
    cur = kind;
    res[kind] = {};
    t0 = now();
    v.src = src;
    v.load();
    tryPlay();
    summarize();
  }
  function togglePlay() { if (v.paused) { tryPlay(); } else { v.pause(); } }
  function seekBy(d) {
    try { v.currentTime = Math.max(0, v.currentTime + d); } catch (e) { mlog('seek failed: ' + e); }
  }
  function back() { seekBy(-10); }
  function fwd() { seekBy(10); }
  function mediaKey(e) {
    var byName = { MediaPlayPause: togglePlay, MediaPlay: togglePlay, MediaPause: togglePlay, MediaRewind: back, MediaFastForward: fwd };
    var byCode = { 179: togglePlay, 415: togglePlay, 19: togglePlay, 412: back, 417: fwd };
    var fn = byName[e.key] || byCode[e.keyCode];
    if (fn) { fn(); }
  }
  $('b-mp4').onclick = function () { load('mp4', 'media/sample-h264.mp4'); };
  $('b-webm').onclick = function () { load('webm', 'media/sample-vp9.webm'); };
  $('b-pp').onclick = togglePlay;
  $('b-back').onclick = back;
  $('b-fwd').onclick = fwd;
  $('b-unload').onclick = unload;
  $('b-fs').onclick = function () {
    var f = v.requestFullscreen || v.webkitRequestFullscreen || v.mozRequestFullScreen || v.msRequestFullscreen || v.webkitEnterFullscreen;
    if (!f) { set('fullscreen', 'no method'); return; }
    try { f.call(v); set('fullscreen', 'called'); } catch (e) { set('fullscreen', 'threw ' + e); }
  };
  document.addEventListener('fullscreenchange', function () { mlog('fullscreenchange'); }, false);
  document.addEventListener('webkitfullscreenchange', function () { mlog('webkitfullscreenchange'); }, false);

  /* 7. Provider probe (probe only; not an app dependency). Host is validated: it comes from the URL. */
  var inv = (/[?&]inv=([A-Za-z0-9.\-]+(?::\d+)?)(?:&|$)/.exec(location.search) || [])[1] || 'invidious.nerdvpn.de';
  $('b-probe').onclick = function () {
    var t = now();
    var x = new XMLHttpRequest();
    var done = function (what) { set('provider', inv + ' ' + what + ' ' + (now() - t) + 'ms'); };
    set('provider', inv + ' probing...');
    x.onload = function () { done('HTTP ' + x.status + ' ' + x.responseText.length + 'B'); };
    x.onerror = function () { done('status 0 (CORS, TLS or network blocked)'); };
    x.ontimeout = function () { done('timeout'); };
    try { x.open('GET', 'https://' + inv + '/api/v1/stats', true); x.timeout = 15000; x.send(); } catch (e) { done('threw ' + e); }
  };
  set('provider', inv + ' (not probed)');
  set('state', 'ready');
}());
