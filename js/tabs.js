/* Tabs, in two flavours:
   - [data-video-tabs]: switch one embedded player between several replays (e.g. English / French).
     [role="tab"] buttons carry data-video (embed URL) and data-title (iframe title), followed by
     a single [role="tabpanel"] holding the iframe.
   - [data-tabs]: switch between separate panels (e.g. an English and a French bio).
     Each [role="tab"] button's aria-controls names its own [role="tabpanel"]; inactive panels
     get the hidden attribute. */
document.querySelectorAll('[data-video-tabs], [data-tabs]').forEach(function (group) {
  var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
  var isVideo = group.hasAttribute('data-video-tabs');
  var panel = isVideo && group.querySelector('[role="tabpanel"]');
  var frame = panel && panel.querySelector('iframe');
  // Skip incomplete groups (e.g. tabs commented out) so one bad block can't break the others.
  if (!tabs.length || (isVideo && !frame)) { return; }

  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      if (!isVideo) {
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) { p.hidden = !on; }
      }
    });
    if (isVideo) {
      panel.setAttribute('aria-labelledby', tab.id);
      if (frame.getAttribute('src') !== tab.dataset.video) {
        frame.setAttribute('src', tab.dataset.video);
      }
      frame.title = tab.dataset.title;
    }
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    // Arrow keys move between tabs, as screen-reader users expect from a tab list.
    tab.addEventListener('keydown', function (e) {
      var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) { return; }
      e.preventDefault();
      var next = tabs[(i + step + tabs.length) % tabs.length];
      next.focus();
      select(next);
    });
  });
});
