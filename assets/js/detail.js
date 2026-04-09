(function (window, $) {
  function renderDetail() {
    const slug = window.LetteringApp.getQueryParam("slug");
    const item = window.LetteringStore.getItemBySlug(slug);

    if (!item) {
      window.LetteringApp.renderEmptyState(
        "#detail-container",
        "Pieza no encontrada",
        "No se encontro un registro para el identificador enviado."
      );
      return;
    }

    const isFavorite = window.LetteringStore.isFavorite(item.id);
    const html =
      '<div class="detail-shell">' +
      '  <div class="row g-4">' +
      '    <div class="col-lg-6">' +
      '      <div class="detail-image"><img src="' + window.LetteringApp.escapeHtml(item.image) + '" alt="' + window.LetteringApp.escapeHtml(item.title) + '"></div>' +
      "    </div>" +
      '    <div class="col-lg-6">' +
      '      <span class="eyebrow">' + window.LetteringApp.escapeHtml(item.category) + "</span>" +
      '      <h2 class="detail-title">' + window.LetteringApp.escapeHtml(item.title) + "</h2>" +
      '      <p class="detail-copy mt-3">' + window.LetteringApp.escapeHtml(item.description) + "</p>" +
      '      <div class="detail-meta">' +
      '        <div class="detail-stat"><strong>Estilo</strong><span>' + window.LetteringApp.escapeHtml(item.style) + "</span></div>" +
      '        <div class="detail-stat"><strong>Fecha</strong><span>' + window.LetteringApp.formatDate(item.createdAt) + "</span></div>" +
      '        <div class="detail-stat"><strong>Estado</strong><span>' + (item.featured ? "Destacada" : "Catalogo") + "</span></div>" +
      "      </div>" +
      '      <div class="tag-list mb-4">' + window.LetteringApp.renderTags(item.tags) + "</div>" +
      '      <div class="d-flex flex-wrap gap-2">' +
      '        <button class="btn btn-primary toggle-detail-favorite" data-id="' + window.LetteringApp.escapeHtml(item.id) + '" type="button">' +
      (isFavorite ? "Quitar de favoritos" : "Guardar en favoritos") +
      "</button>" +
      '        <a class="btn btn-outline-dark" href="galeria.html">Volver a galeria</a>' +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</div>";

    $("#detail-container").html(html);
  }

  $(function () {
    renderDetail();

    $(document).on("click", ".toggle-detail-favorite", function () {
      window.LetteringStore.toggleFavorite($(this).data("id"));
      renderDetail();
    });
  });
})(window, jQuery);
