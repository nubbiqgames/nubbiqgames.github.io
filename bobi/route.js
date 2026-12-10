/* Bobi bio-link yonlendirme mantigi. Harici betik yok, izleyici yok.
   route(ua, platform, touchPoints, search) -> {s, url|null}  (url null = masaustu: sayfayi goster) */
(function (root) {
  var PLAY = "https://play.google.com/store/apps/details?id=com.yabugames.bobi";
  var APPLE = "https://apps.apple.com/app/id6841087862";
  function source(search) {
    var m = /[?&]s=([^&#]*)/.exec(search || "");
    var v = m ? decodeURIComponent(m[1]).toLowerCase() : "";
    return v === "tt" || v === "ig" || v === "yt" ? v : "web";
  }
  function playUrl(s) {
    return PLAY + "&referrer=utm_source%3D" + s + "%26utm_medium%3Dsocial%26utm_campaign%3Dbio";
  }
  // App Store Connect kampanya baglantisi (pt = saglayici kodu, gizli degil; ct = kaynak). App Analytics > Campaigns'te gorunur.
  function appleUrl(s) {
    return "https://apps.apple.com/app/apple-store/id6841087862?pt=129500677&ct=bio_" + s + "&mt=8";
  }
  function route(ua, platform, touchPoints, search) {
    var s = source(search);
    ua = ua || "";
    if (/android/i.test(ua)) return { s: s, url: playUrl(s), os: "android" };
    var ios = /iPhone|iPad|iPod/i.test(ua) || (platform === "MacIntel" && touchPoints > 1);
    if (ios) return { s: s, url: appleUrl(s), os: "ios" };
    return { s: s, url: null, os: "web" };
  }
  var api = { route: route, playUrl: playUrl, appleUrl: appleUrl, source: source, APPLE: APPLE };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.BobiRoute = api;
})(this);
