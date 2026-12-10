/* Yonlendir (Android -> Google Play, iPhone/iPad -> App Store); masaustunde rozetlerin Play baglantisina kaynak ekler. */
(function () {
  var r = BobiRoute.route(navigator.userAgent, navigator.platform, navigator.maxTouchPoints || 0, location.search);
  var play = document.getElementById("play");
  if (play) play.href = BobiRoute.playUrl(r.s);
  var apple = document.getElementById("apple");
  if (apple) apple.href = BobiRoute.appleUrl(r.s);
  if (r.url) location.replace(r.url);
})();
