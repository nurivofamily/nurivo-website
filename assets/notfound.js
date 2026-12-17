(function () {
  var p = '';
  try { p = decodeURIComponent(location.pathname + location.search).toLowerCase(); } catch (e) { p = location.pathname.toLowerCase(); }
  if (p.indexOf('join') !== -1) location.replace('/#join');
  else if (p.indexOf('ask') !== -1) location.replace('/#ask');
})();
