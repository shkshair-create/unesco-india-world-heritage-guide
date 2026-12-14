// Filters the 45-site table in the page. No network calls.
(function () {
  var search = document.getElementById('q');
  var typeSel = document.getElementById('type');
  var stateSel = document.getElementById('state');
  var resetBtn = document.getElementById('reset');
  var countEl = document.getElementById('count');
  var table = document.getElementById('sites-table');
  if (!search || !typeSel || !stateSel || !resetBtn || !countEl || !table) { return; }

  var rows = Array.prototype.slice.call(table.querySelectorAll('tbody tr'));
  var total = rows.length;

  function applyFilters() {
    var term = search.value.trim().toLowerCase();
    var type = typeSel.value;
    var state = stateSel.value;
    var shown = 0;

    rows.forEach(function (row) {
      var ok = true;
      if (term && row.getAttribute('data-search').indexOf(term) === -1) { ok = false; }
      if (type && row.getAttribute('data-type') !== type) { ok = false; }
      if (state && row.getAttribute('data-states').indexOf('|' + state + '|') === -1) { ok = false; }
      row.hidden = !ok;
      if (ok) { shown += 1; }
    });

    if (shown === 0) {
      countEl.textContent = 'No sites match these filters. Try a different word, or clear the filters.';
    } else {
      countEl.textContent = 'Showing ' + shown + ' of ' + total + ' sites.';
    }
  }

  search.addEventListener('input', applyFilters);
  typeSel.addEventListener('change', applyFilters);
  stateSel.addEventListener('change', applyFilters);
  resetBtn.addEventListener('click', function () {
    search.value = '';
    typeSel.value = '';
    stateSel.value = '';
    applyFilters();
    search.focus();
  });

  applyFilters();
})();
