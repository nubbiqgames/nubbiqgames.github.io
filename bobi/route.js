/* Bobi bio-link yonlendirme mantigi. Harici betik yok, izleyici yok.
   route(ua, platform, touchPoints, search) -> {s, url|null}  (url null = masaustu: sayfayi goster) */
(function (root) {
  // 16 Ara 2026: Bobi yeni paketle yeniden yayinlaniyor (com.bobiblockpuzzle.game). Eski App Store kaydi satistan cekildi;
  // yeni iOS uygulamasinin sayisal kimligi gelince APPLE_ID'ye yazilir. Bos iken iPhone sayfayi gorur (App Store rozeti gizli).
  var PLAY = "https://play.google.com/store/apps/details?id=com.bobiblockpuzzle.game";
  var APPLE_ID = "6848200386";  // 17 Ara 2026: yeni iOS uygulamasi yayinda (US dahil 175 ulke)
  var APPLE = APPLE_ID ? "https://apps.apple.com/app/id" + APPLE_ID : null;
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
    if (!APPLE_ID) return null;
    return "https://apps.apple.com/app/apple-store/id" + APPLE_ID + "?pt=129500677&ct=bio_" + s + "&mt=8";
  }
  function route(ua, platform, touchPoints, search) {
    var s = source(search);
    ua = ua || "";
    if (/android/i.test(ua)) return { s: s, url: playUrl(s), os: "android" };
    var ios = /iPhone|iPad|iPod/i.test(ua) || (platform === "MacIntel" && touchPoints > 1);
    if (ios) return { s: s, url: appleUrl(s), os: "ios" };  // appleUrl null -> sayfa gosterilir
    return { s: s, url: null, os: "web" };
  }
  var api = { route: route, playUrl: playUrl, appleUrl: appleUrl, source: source, APPLE: APPLE };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.BobiRoute = api;
})(this);
