/* Yonlendir (Android -> Google Play, iPhone/iPad -> App Store); masaustunde rozetlerin Play baglantisina kaynak ekler. */
(function () {
  var r = BobiRoute.route(navigator.userAgent, navigator.platform, navigator.maxTouchPoints || 0, location.search);
  var play = document.getElementById("play");
  if (play) play.href = BobiRoute.playUrl(r.s);
  var apple = document.getElementById("apple");
  var au = BobiRoute.appleUrl(r.s);
  if (apple && au) {
    apple.href = au; apple.parentNode.hidden = false;
    var soon = document.getElementById("ios-soon");
    if (soon) soon.hidden = true;
  }
  if (r.url) location.replace(r.url);
})();
