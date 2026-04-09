(function (window, $) {
  function renderFavorites() {
    const favoriteIds = window.LetteringStore.getFavorites();
    const items = window.LetteringStore.getItems().filter(function (item) {
      return favoriteIds.includes(item.id);
    });

    if (!items.length) {
      $("#favorites-grid").empty();
      window.LetteringApp.renderEmptyState(
        "#favorites-empty",
        "Todavia no guardaste favoritos",
        "Desde la galeria o el detalle puedes marcar piezas para revisarlas despues."
      );
      return;
    }

    $("#favorites-empty").addClass("d-none").empty();
    $("#favorites-grid").html(items.map(function (item) {
      return window.LetteringApp.renderCard(item);
    }).join(""));

    window.LetteringApp.bindFavoriteButtons("#favorites-grid", renderFavorites);
  }

  $(function () {
    renderFavorites();
  });
})(window, jQuery);
