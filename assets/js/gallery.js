(function (window, $) {
  function sortItems(items, sort) {
    const copy = items.slice();

    if (sort === "title") {
      return copy.sort(function (a, b) {
        return a.title.localeCompare(b.title);
      });
    }

    return copy.sort(function (a, b) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }

  function getFilters() {
    return {
      search: ($("#search-input").val() || "").trim().toLowerCase(),
      category: $("#category-filter").val() || "all",
      sort: $("#sort-filter").val() || "recent"
    };
  }

  function fillCategoryFilter() {
    const categories = window.LetteringApp.getUniqueCategories(window.LetteringStore.getItems());
    const initialCategory = window.LetteringApp.getQueryParam("category") || "all";
    const options = ['<option value="all">Todas</option>'].concat(categories.map(function (category) {
      return '<option value="' + window.LetteringApp.escapeHtml(category) + '">' + window.LetteringApp.escapeHtml(category) + "</option>";
    }));

    $("#category-filter").html(options.join(""));
    $("#category-filter").val(initialCategory);
  }

  function renderGallery() {
    const filters = getFilters();
    const items = window.LetteringStore.getItems();
    const filtered = sortItems(items.filter(function (item) {
      const haystack = [item.title, item.category, item.style].concat(item.tags || []).join(" ").toLowerCase();
      const matchesSearch = !filters.search || haystack.includes(filters.search);
      const matchesCategory = filters.category === "all" || item.category === filters.category;
      return matchesSearch && matchesCategory;
    }), filters.sort);

    $("#results-summary").text(filtered.length + " pieza(s) encontradas");

    if (!filtered.length) {
      $("#gallery-grid").empty();
      window.LetteringApp.renderEmptyState(
        "#gallery-empty",
        "No hay resultados",
        "Prueba con otra categoria o limpia los filtros para volver al listado completo."
      );
      return;
    }

    $("#gallery-empty").addClass("d-none").empty();
    $("#gallery-grid").html(filtered.map(function (item) {
      return window.LetteringApp.renderCard(item);
    }).join(""));

    window.LetteringApp.bindFavoriteButtons("#gallery-grid", renderGallery);
  }

  $(function () {
    fillCategoryFilter();
    renderGallery();

    $("#search-input, #category-filter, #sort-filter").on("input change", renderGallery);

    $("#reset-filters").on("click", function () {
      $("#search-input").val("");
      $("#category-filter").val("all");
      $("#sort-filter").val("recent");
      renderGallery();
    });
  });
})(window, jQuery);
