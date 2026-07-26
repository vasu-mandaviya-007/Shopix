"""
Custom widget for Category.filterable_specs.

Plain CheckboxSelectMultiple 50-100 specs ke saath unusable ho jaata hai --
na search hai na sorting. Ye widget ek chhota self-contained checkbox picker
deta hai jisme: live search, sort (A-Z / Most used / Least used), aur
"X selected" live counter. Koi extra static file / collectstatic nahi chahiye.
"""

from django import forms
from django.utils.html import escape, format_html
from django.utils.safestring import mark_safe
from string import Template


WIDGET_TEMPLATE = Template("""
<div class="spec-filter-widget" id="$widget_id-wrapper" style="max-width: 480px;">
  <style>
    #$widget_id-wrapper .spec-filter-toolbar { display: flex; gap: 8px; margin-bottom: 8px; flex-wrap: wrap; }
    #$widget_id-wrapper .spec-filter-search {
      flex: 1 1 100%; padding: 8px 12px; border-radius: 8px;
      border: 1px solid #d1d5db; font-size: 13px; outline: none;
    }
    .dark #$widget_id-wrapper .spec-filter-search { background: #1f2937; border-color: #374151; color: #e5e7eb; }
    #$widget_id-wrapper .spec-filter-sortbtn {
      font-size: 12px; padding: 5px 10px; border-radius: 999px;
      border: 1px solid #d1d5db; background: #f9fafb; cursor: pointer;
      color: #374151; transition: all .15s ease;
    }
    #$widget_id-wrapper .spec-filter-sortbtn:hover { background: #eef2ff; border-color: #a5b4fc; }
    #$widget_id-wrapper .spec-filter-sortbtn.active { background: #4f46e5; border-color: #4f46e5; color: #fff; }
    .dark #$widget_id-wrapper .spec-filter-sortbtn { background: #1f2937; border-color: #374151; color: #d1d5db; }
    #$widget_id-wrapper .spec-filter-meta { font-size: 12px; color: #6b7280; margin-bottom: 6px; }
    #$widget_id-wrapper .spec-filter-list {
      max-height: 340px; overflow-y: auto; border: 1px solid #e5e7eb;
      border-radius: 10px; padding: 4px;
    }
    .dark #$widget_id-wrapper .spec-filter-list { border-color: #374151; }
    #$widget_id-wrapper .spec-filter-row {
      display: flex; align-items: center; justify-content: space-between;
      gap: 10px; padding: 7px 10px; border-radius: 7px; cursor: pointer; font-size: 13px;
    }
    #$widget_id-wrapper .spec-filter-row:hover { background: #f3f4f6; }
    .dark #$widget_id-wrapper .spec-filter-row:hover { background: #1f2937; }
    #$widget_id-wrapper .spec-filter-row input { margin-right: 8px; accent-color: #4f46e5; }
    #$widget_id-wrapper .spec-filter-label { color: #111827; }
    .dark #$widget_id-wrapper .spec-filter-label { color: #e5e7eb; }
    #$widget_id-wrapper .spec-filter-count {
      font-size: 11px; color: #6b7280; background: #f3f4f6;
      padding: 2px 8px; border-radius: 999px; white-space: nowrap;
    }
    .dark #$widget_id-wrapper .spec-filter-count { background: #111827; color: #9ca3af; }
    #$widget_id-wrapper .spec-filter-empty { text-align: center; padding: 16px; font-size: 13px; color: #9ca3af; }
  </style>

  <div class="spec-filter-toolbar">
    <input type="text" class="spec-filter-search" placeholder="Spec search karo... (e.g. RAM, Color)" />
    <button type="button" class="spec-filter-sortbtn" data-sort="name-asc">A → Z</button>
    <button type="button" class="spec-filter-sortbtn" data-sort="count-desc">Most used</button>
    <button type="button" class="spec-filter-sortbtn" data-sort="count-asc">Least used</button>
  </div>

  <div class="spec-filter-meta">
    <span class="spec-filter-selected-count">0</span> selected &middot;
    <span class="spec-filter-visible-count">$total</span> specs
  </div>

  <div class="spec-filter-list">
    $rows
    <div class="spec-filter-empty" style="display:none;">Koi match nahi mila.</div>
  </div>
</div>

<script>
(function () {
  var root = document.getElementById("$widget_id-wrapper");
  if (!root || root.dataset.bound) return;
  root.dataset.bound = "1";

  var list = root.querySelector(".spec-filter-list");
  var rows = Array.prototype.slice.call(root.querySelectorAll(".spec-filter-row"));
  var searchInput = root.querySelector(".spec-filter-search");
  var emptyMsg = root.querySelector(".spec-filter-empty");
  var selectedCountEl = root.querySelector(".spec-filter-selected-count");
  var visibleCountEl = root.querySelector(".spec-filter-visible-count");
  var sortBtns = Array.prototype.slice.call(root.querySelectorAll(".spec-filter-sortbtn"));

  function updateSelectedCount() {
    selectedCountEl.textContent = root.querySelectorAll(".spec-filter-row input:checked").length;
  }

  function applySearch() {
    var q = searchInput.value.trim().toLowerCase();
    var visible = 0;
    rows.forEach(function (row) {
      var match = row.dataset.name.indexOf(q) !== -1;
      row.style.display = match ? "flex" : "none";
      if (match) visible++;
    });
    visibleCountEl.textContent = visible;
    emptyMsg.style.display = visible === 0 ? "block" : "none";
  }

  function sortRows(mode) {
    var sorted = rows.slice().sort(function (a, b) {
      if (mode === "name-asc") return a.dataset.name.localeCompare(b.dataset.name);
      var ca = parseInt(a.dataset.count, 10) || 0;
      var cb = parseInt(b.dataset.count, 10) || 0;
      return mode === "count-desc" ? cb - ca : ca - cb;
    });
    sorted.forEach(function (row) { list.insertBefore(row, emptyMsg); });
    rows = sorted;
    sortBtns.forEach(function (b) { b.classList.remove("active"); });
    var activeBtn = root.querySelector('.spec-filter-sortbtn[data-sort="' + mode + '"]');
    if (activeBtn) activeBtn.classList.add("active");
  }

  searchInput.addEventListener("input", applySearch);
  root.addEventListener("change", function (e) {
    if (e.target && e.target.matches('.spec-filter-row input[type="checkbox"]')) updateSelectedCount();
  });
  sortBtns.forEach(function (btn) {
    btn.addEventListener("click", function () { sortRows(btn.dataset.sort); });
  });

  updateSelectedCount();
  sortRows("count-desc");
})();
</script>
""")


class SpecCheckboxSelectMultiple(forms.CheckboxSelectMultiple):
    """
    Search + sort ke saath checkbox picker.
    `counts` = {spec_name: product_count} -- isi se "Most used"/"Least used"
    sort hota hai aur label ke saath count dikhta hai.
    """

    def __init__(self, counts=None, attrs=None):
        self.counts = counts or {}
        super().__init__(attrs)

    def render(self, name, value, attrs=None, renderer=None):
        value = value or []
        if not isinstance(value, (list, tuple)):
            value = [value]
        value = {str(v) for v in value}

        widget_id = (attrs or {}).get("id") or f"id_{name}"

        rows_html = []
        for option_value, _ in self.choices:
            count = self.counts.get(option_value, 0)
            checked = str(option_value) in value
            cb_id = f"{widget_id}_{escape(option_value)}"
            rows_html.append(format_html(
                '<label class="spec-filter-row" data-name="{lname}" data-count="{count}" for="{cb_id}">'
                '<span style="display:flex;align-items:center;">'
                '<input type="checkbox" name="{name}" value="{value}" id="{cb_id}" {checked}>'
                '<span class="spec-filter-label">{label}</span>'
                '</span>'
                '<span class="spec-filter-count">{count} product{plural}</span>'
                '</label>',
                lname=option_value.lower(), count=count, cb_id=cb_id, name=name,
                value=option_value, checked=mark_safe("checked") if checked else "",
                label=option_value, plural="" if count == 1 else "s",
            ))

        html = WIDGET_TEMPLATE.substitute(
            widget_id=widget_id,
            rows=mark_safe("".join(rows_html)),
            total=len(rows_html),
        )
        return mark_safe(html)