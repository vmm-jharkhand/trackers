/***** PHONE REMINDERS (25 Dec 2026) – DEMO, AM only *****
 * Web Push from Apps Script: VAPID (ES256) + aes128gcm (RFC 8291 / 8188), P-256 done with BigInt.
 * rmInfo: public key + number of this login's phones · rmSub / rmUnsub: add / remove this phone
 * rmSend: ring the phones of the login that pressed the button (never any other login in this demo).
 * Script properties: RM_VAPID (key pair, made once here) and RM_SUBS (list of phones). */
var RM_HOSTS = /^https:\/\/(web\.push\.apple\.com|fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9.-]+\.notify\.windows\.com)\//;
var RM_SITE = 'https://vmm-jharkhand.github.io/trackers/';

function rm_(q, u) {
  if (u.role !== 'AM') throw new Error('Reminders are open for AM only for now.');
  if (q.action === 'rmInfo') return { key: rmVapid_().pub, phones: rmSubs_().filter(function (s) { return s.emp === u.emp; }).length };
  if (q.action === 'rmSub' || q.action === 'rmUnsub') {
    var s = q.sub || {}, k = s.keys || {}, ep = String(s.endpoint || '');
    if (!RM_HOSTS.test(ep) || ep.length > 700) throw new Error('This phone cannot be registered for notifications.');
    if (q.action === 'rmSub' && (rmB64d_(k.p256dh).length !== 65 || rmB64d_(k.auth).length !== 16)) throw new Error('Bad request.');
    var lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      var L = rmSubs_().filter(function (x) { return x.ep !== ep; });
      if (q.action === 'rmSub') {
        L.push({ emp: u.emp, ep: ep, k: String(k.p256dh), a: String(k.auth) });
        var mine = L.filter(function (x) { return x.emp === u.emp; });
        if (mine.length > 5) L.splice(L.indexOf(mine[0]), 1);
      }
      rmSave_(L);
    } finally { lock.releaseLock(); }
    log_(u, q.action, '');
    return { ok: true };
  }
  if (q.action === 'rmSend') {
    var me = rmSubs_().filter(function (x) { return x.emp === u.emp; }), store = up(q.store);
    if (!/^[A-Z]{2}\d{2}$/.test(store)) throw new Error('Bad request.');
    if (!me.length) throw new Error('No phone is set up yet. Turn on notifications on your phone first.');
    var msg = rmMsg_(store, String(q.title || 'Reminder').slice(0, 120), String(q.body || '').slice(0, 900));
    var wait = Math.min(Math.max(+q.wait || 0, 0), 15); if (wait) Utilities.sleep(wait * 1000);
    var sent = 0, dead = [], errs = [];
    me.forEach(function (x) {
      var c = rmPush_(x, msg);
      if (c >= 200 && c < 300) sent++; else { errs.push(c); if (c === 404 || c === 410) dead.push(x.ep); }
    });
    if (dead.length) {
      var lk = LockService.getScriptLock(); lk.waitLock(20000);
      try { rmSave_(rmSubs_().filter(function (x) { return dead.indexOf(x.ep) < 0; })); } finally { lk.releaseLock(); }
    }
    log_(u, 'rmSend', store + ' sent ' + sent + '/' + me.length + (errs.length ? ' errors ' + errs.join(',') : ''));
    if (!sent) throw new Error(dead.length === me.length ? 'Notifications were turned off on the phone. Turn them on again.' : 'The phone service refused the reminder (code ' + errs.join(', ') + ').');
    return { sent: sent };
  }
  throw new Error('Unknown action');
}
// Declarative Web Push (iPhone iOS 18.4+): iOS shows it by itself with the default sound, without waking the portal's sw.js.
// Older iPhones and Android get the same message through the push event in sw.js.
function rmMsg_(store, title, body) {
  return JSON.stringify({ web_push: 8030, notification: { title: title, body: body, navigate: RM_SITE + '?rm=' + store, silent: false }, title: title, body: body, store: store });
}
function rmSubs_() { try { return JSON.parse(P_().getProperty('RM_SUBS') || '[]'); } catch (e) { return []; } }
function rmSave_(L) { P_().setProperty('RM_SUBS', JSON.stringify(L)); }
function rmVapid_() {
  var p = P_().getProperty('RM_VAPID'); if (p) return JSON.parse(p);
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    p = P_().getProperty('RM_VAPID'); if (p) return JSON.parse(p);
    var d = rmScalar_(), o = { d: d.toString(16), pub: rmB64_(rmPub_(d)) };
    P_().setProperty('RM_VAPID', JSON.stringify(o)); return o;
  } finally { lock.releaseLock(); }
}
function rmPush_(sub, msg) {
  var v = rmVapid_(), aud = sub.ep.match(/^https:\/\/[^\/]+/)[0];
  var body = rmEncrypt_(sub, rmUtf8_(msg), rmScalar_(), rmRand_().slice(0, 16));
  var r = UrlFetchApp.fetch(sub.ep, { method: 'post', contentType: 'application/octet-stream', payload: body.map(function (b) { return b > 127 ? b - 256 : b; }), muteHttpExceptions: true,
    headers: { 'Content-Encoding': 'aes128gcm', TTL: '3600', Urgency: 'high', Authorization: 'vapid t=' + rmJwt_(aud, v.d) + ', k=' + v.pub } });
  return r.getResponseCode();
}
function rmJwt_(aud, dHex) {
  var t = rmB64_(rmUtf8_(JSON.stringify({ typ: 'JWT', alg: 'ES256' }))) + '.' + rmB64_(rmUtf8_(JSON.stringify({ aud: aud, exp: Math.floor(Date.now() / 1000) + 43200, sub: RM_SITE })));
  return t + '.' + rmB64_(rmSign_(rmUtf8_(t), BigInt('0x' + dHex)));
}
// ---- bytes (0-255 arrays)
function rmU_(a) { return a.map(function (b) { return b & 255; }); }
function rmS_(a) { return a.map(function (b) { return b > 127 ? b - 256 : b; }); }
function rmUtf8_(s) { return rmU_(Utilities.newBlob(s).getBytes()); }
function rmB64_(a) { return Utilities.base64EncodeWebSafe(rmS_(a)).replace(/=+$/, ''); }
function rmB64d_(s) { s = String(s || '').replace(/=+$/, ''); while (s.length % 4) s += '='; return rmU_(Utilities.base64DecodeWebSafe(s)); }
function rmSha_(a) { return rmU_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, rmS_(a))); }
function rmHmac_(k, m) { return rmU_(Utilities.computeHmacSha256Signature(rmS_(m), rmS_(k))); }
function rmRand_() { var s = ''; for (var i = 0; i < 4; i++) s += Utilities.getUuid(); return rmSha_(rmUtf8_(s)); }
function rmInt_(a) { return BigInt('0x' + a.map(function (b) { return ('0' + b.toString(16)).slice(-2); }).join('')); }
function rm32_(n) { var h = n.toString(16), o = []; while (h.length < 64) h = '0' + h; for (var i = 0; i < 64; i += 2) o.push(parseInt(h.substr(i, 2), 16)); return o; }
// ---- P-256
function rmC_() {
  if (!rmC_.c) rmC_.c = { p: BigInt('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff'), n: BigInt('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551'),
    b: BigInt('0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b'),
    G: [BigInt('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'), BigInt('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5')] };
  return rmC_.c;
}
function rmMod_(a, m) { var r = a % m; return r < BigInt(0) ? r + m : r; }
function rmInv_(a, m) { var z = BigInt(0), r0 = m, r1 = rmMod_(a, m), t0 = z, t1 = BigInt(1); while (r1 !== z) { var q = r0 / r1, r = r0 - q * r1; r0 = r1; r1 = r; var t = t0 - q * t1; t0 = t1; t1 = t; } return rmMod_(t0, m); }
function rmAdd_(P, Q) {
  if (!P) return Q; if (!Q) return P;
  var p = rmC_().p, l;
  if (P[0] === Q[0]) { if (P[1] !== Q[1]) return null; l = (BigInt(3) * P[0] * P[0] - BigInt(3)) * rmInv_(BigInt(2) * P[1], p); } else l = (Q[1] - P[1]) * rmInv_(Q[0] - P[0], p);
  l = rmMod_(l, p); var x = rmMod_(l * l - P[0] - Q[0], p); return [x, rmMod_(l * (P[0] - x) - P[1], p)];
}
function rmMul_(k, P) { var R = null, b = k.toString(2); for (var i = 0; i < b.length; i++) { R = rmAdd_(R, R); if (b[i] === '1') R = rmAdd_(R, P); } return R; }
function rmScalar_() { var n = rmC_().n, d; do { d = rmInt_(rmRand_()); } while (d === BigInt(0) || d >= n); return d; }
function rmPub_(d) { var Q = rmMul_(d, rmC_().G); return [4].concat(rm32_(Q[0]), rm32_(Q[1])); }
function rmPoint_(a) {
  var c = rmC_(), x = rmInt_(a.slice(1, 33)), y = rmInt_(a.slice(33, 65));
  if (a[0] !== 4 || a.length !== 65 || x >= c.p || y >= c.p || rmMod_(y * y - x * x * x + BigInt(3) * x - c.b, c.p) !== BigInt(0)) throw new Error('Bad phone key.');
  return [x, y];
}
function rmSign_(m, d) {
  var c = rmC_(), z = rmInt_(rmSha_(m)), r, s;
  do { var k = rmScalar_(); r = rmMod_(rmMul_(k, c.G)[0], c.n); s = rmMod_(rmInv_(k, c.n) * (z + r * d), c.n); } while (r === BigInt(0) || s === BigInt(0));
  return rm32_(r).concat(rm32_(s));
}
// ---- message encryption
function rmEncrypt_(sub, plain, d, salt) {
  var ua = rmB64d_(sub.k), as = rmPub_(d), ecdh = rm32_(rmMul_(d, rmPoint_(ua))[0]);
  var ikm = rmHmac_(rmHmac_(rmB64d_(sub.a), ecdh), rmUtf8_('WebPush: info').concat([0], ua, as, [1]));
  var prk = rmHmac_(salt, ikm);
  var key = rmHmac_(prk, rmUtf8_('Content-Encoding: aes128gcm').concat([0, 1])).slice(0, 16), iv = rmHmac_(prk, rmUtf8_('Content-Encoding: nonce').concat([0, 1])).slice(0, 12);
  return salt.concat([0, 0, 16, 0, 65], as, rmGcm_(key, iv, plain.concat([2])));
}
function rmAes_(key) {
  var S = [], i, j, p = 1, q = 1;
  do { p = (p ^ (p << 1) ^ (p & 128 ? 0x11b : 0)) & 255; q ^= q << 1; q ^= q << 2; q ^= q << 4; q &= 255; if (q & 128) q ^= 9; var x = q ^ (q << 1 | q >> 7) ^ (q << 2 | q >> 6) ^ (q << 3 | q >> 5) ^ (q << 4 | q >> 4); S[p] = (x ^ 99) & 255; } while (p !== 1);
  S[0] = 99;
  var w = key.slice(), rc = 1;
  for (i = 16; i < 176; i += 4) {
    var t = w.slice(i - 4, i);
    if (i % 16 === 0) { t = [S[t[1]] ^ rc, S[t[2]], S[t[3]], S[t[0]]]; rc = (rc << 1) ^ (rc & 128 ? 0x11b : 0); }
    for (j = 0; j < 4; j++) w[i + j] = w[i - 16 + j] ^ t[j];
  }
  var x2 = function (a) { return ((a << 1) ^ (a & 128 ? 0x1b : 0)) & 255; };
  return function (blk) {
    var s = blk.map(function (b, n) { return b ^ w[n]; });
    for (var r = 1; r <= 10; r++) {
      var o = []; for (var n = 0; n < 16; n++) o[n] = S[s[(n + 4 * (n % 4)) % 16]];
      if (r < 10) for (var c = 0; c < 16; c += 4) { var a = o.slice(c, c + 4), e = a[0] ^ a[1] ^ a[2] ^ a[3]; for (n = 0; n < 4; n++) o[c + n] = a[n] ^ e ^ x2(a[n] ^ a[(n + 1) % 4]); }
      s = o.map(function (b, m) { return b ^ w[16 * r + m]; });
    }
    return s;
  };
}
function rmGcm_(key, iv, pt) {
  var E = rmAes_(key), zero = []; while (zero.length < 16) zero.push(0);
  var H = rmInt_(E(zero)), one = BigInt(1), R = BigInt('0xe1000000000000000000000000000000');
  var ctr = function (n) { return iv.concat([n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255]); }, ct = [];
  for (var i = 0; i < pt.length; i += 16) { var ks = E(ctr(2 + i / 16)); for (var j = 0; j < 16 && i + j < pt.length; j++) ct.push(pt[i + j] ^ ks[j]); }
  var mul = function (X) { var Z = BigInt(0), V = H; for (var b = 127; b >= 0; b--) { if ((X >> BigInt(b)) & one) Z ^= V; V = V & one ? (V >> one) ^ R : V >> one; } return Z; };
  var d = ct.slice(); while (d.length % 16) d.push(0);
  var bits = ct.length * 8; d = d.concat([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, bits >>> 24 & 255, bits >>> 16 & 255, bits >>> 8 & 255, bits & 255]);
  var Y = BigInt(0); for (i = 0; i < d.length; i += 16) Y = mul(Y ^ rmInt_(d.slice(i, i + 16)));
  var h = Y.toString(16); while (h.length < 32) h = '0' + h;
  var e0 = E(ctr(1)); for (i = 0; i < 16; i++) ct.push(e0[i] ^ parseInt(h.substr(2 * i, 2), 16));
  return ct;
}
// Run by hand from the editor: checks keys, signing and encryption, and what Apple's push service answers to a made-up phone address (no phone rings).
function rmSelfTest() {
  var t0 = Date.now(), v = rmVapid_(); console.log('key ok, length ' + v.pub.length + ', ' + (Date.now() - t0) + ' ms');
  var d = rmScalar_(), sub = { ep: 'https://web.push.apple.com/selftest', k: rmB64_(rmPub_(d)), a: rmB64_(rmRand_().slice(0, 16)) };
  var r = rmPush_(sub, '{"title":"test"}'); console.log('Apple answered ' + r + ', total ' + (Date.now() - t0) + ' ms');
}
