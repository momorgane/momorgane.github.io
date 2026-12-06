/* Video tabs: switch one embedded player between several replays (e.g. English / French).
   Markup: a [data-video-tabs] wrapper containing [role="tab"] buttons with data-video (embed URL)
   and data-title (iframe title), followed by a [role="tabpanel"] holding the iframe. */
document.querySelectorAll('[data-video-tabs]').forEach(function (group) {
  var tabs = Array.prototype.slice.call(group.querySelectorAll('[role="tab"]'));
  var panel = group.querySelector('[role="tabpanel"]');
  var frame = panel && panel.querySelector('iframe');
  // Skip incomplete groups (e.g. tabs commented out) so one bad block can't break the others.
  if (!tabs.length || !frame) { return; }

  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    if (frame.getAttribute('src') !== tab.dataset.video) {
      frame.setAttribute('src', tab.dataset.video);
    }
    frame.title = tab.dataset.title;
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
