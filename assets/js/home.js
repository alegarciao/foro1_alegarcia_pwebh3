(function (window, $) {
  function renderFeatured() {
    const items = window.LetteringStore.getItems().filter(function (item) {
      return item.featured;
    }).slice(0, 3);

    const html = items.map(function (item) {
      return window.LetteringApp.renderCard(item);
    }).join("");

    $("#featured-grid").html(html);
    window.LetteringApp.bindFavoriteButtons("#featured-grid", renderFeatured);
  }

  function renderCategories() {
    const categories = window.LetteringApp.getUniqueCategories(window.LetteringStore.getItems());
    const html = categories.map(function (category) {
      return (
        '<div class="col-md-6 col-xl-3">' +
        '  <a class="category-pill" href="galeria.html?category=' + encodeURIComponent(category) + '">' +
        "    <strong>" + window.LetteringApp.escapeHtml(category) + "</strong>" +
        "    <span>Explorar piezas de esta categoria</span>" +
        "  </a>" +
        "</div>"
      );
    }).join("");

    $("#category-grid").html(html);
  }

  $(function () {
    renderFeatured();
    renderCategories();
  });
})(window, jQuery);
