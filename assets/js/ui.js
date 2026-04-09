(function (window, $) {
  const App = window.LetteringApp || {};

  App.getCurrentPage = function () {
    return $("body").data("page") || "";
  };

  App.getQueryParam = function (name) {
    return new URLSearchParams(window.location.search).get(name);
  };

  App.escapeHtml = function (text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  App.formatDate = function (value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return "Sin fecha";
    }

    return new Intl.DateTimeFormat("es-BO", {
      year: "numeric",
      month: "short",
      day: "numeric"
    }).format(date);
  };

  App.getUniqueCategories = function (items) {
    return Array.from(new Set(items.map(function (item) {
      return item.category;
    }))).sort();
  };

  App.renderHeader = function () {
    const currentPage = App.getCurrentPage();
    const nav = [
      { href: "index.html", label: "Inicio", key: "home" },
      { href: "galeria.html", label: "Galeria", key: "galeria" },
      { href: "favoritos.html", label: "Favoritos", key: "favoritos" },
      { href: "admin.html", label: "Admin", key: "admin" }
    ];

    const html = [
      '<header class="sticky-top navbar-shell">',
      '  <nav class="navbar navbar-expand-lg navbar-light">',
      '    <div class="container">',
      '      <a class="navbar-brand brand-mark" href="index.html">Lettering Local</a>',
      '      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarMain">',
      '        <span class="navbar-toggler-icon"></span>',
      "      </button>",
      '      <div class="collapse navbar-collapse" id="navbarMain">',
      '        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">'
    ];

    nav.forEach(function (item) {
      html.push(
        '          <li class="nav-item"><a class="nav-link ' + (currentPage === item.key ? "active" : "") +
        '" href="' + item.href + '">' + item.label + "</a></li>"
      );
    });

    html.push(
      "        </ul>",
      "      </div>",
      "    </div>",
      "  </nav>",
      "</header>"
    );

    $("#site-header").html(html.join(""));
  };

  App.renderFooter = function () {
    $("#site-footer").html(
      '<footer class="footer-shell py-4 mt-5"><div class="container d-flex flex-column flex-lg-row justify-content-between gap-2">' +
      "<p>MVP local sin backend, persistido con localStorage.</p>" +
      "<p>HTML, CSS, JavaScript, jQuery y Bootstrap.</p>" +
      "</div></footer>"
    );
  };

  App.renderTags = function (tags) {
    if (!tags || !tags.length) {
      return "";
    }

    return tags.map(function (tag) {
      return '<span class="tag-chip">' + App.escapeHtml(tag) + "</span>";
    }).join("");
  };

  App.renderCard = function (item, options) {
    const favorites = window.LetteringStore.getFavorites();
    const isFavorite = favorites.includes(item.id);
    const showActions = !options || options.showActions !== false;

    return (
      '<div class="col-md-6 col-xl-4">' +
      '  <article class="card-lettering">' +
      '    <div class="card-image">' +
      '      <img src="' + App.escapeHtml(item.image) + '" alt="' + App.escapeHtml(item.title) + '">' +
      "    </div>" +
      '    <div class="card-body">' +
      '      <div class="d-flex justify-content-between align-items-start gap-3">' +
      '        <div>' +
      '          <span class="badge text-bg-light border">' + App.escapeHtml(item.category) + "</span>" +
      '          <h3 class="card-title">' + App.escapeHtml(item.title) + "</h3>" +
      '          <p class="card-meta mb-0">' + App.escapeHtml(item.style) + " · " + App.formatDate(item.createdAt) + "</p>" +
      "        </div>" +
      (item.featured ? '<span class="badge rounded-pill text-bg-dark">Destacada</span>' : "") +
      "      </div>" +
      '      <p class="mt-3 mb-0 text-body-secondary">' + App.escapeHtml(item.description) + "</p>" +
      '      <div class="tag-list">' + App.renderTags(item.tags) + "</div>" +
      (showActions
        ? '<div class="d-flex gap-2 mt-4">' +
          '  <a class="btn btn-dark" href="detalle.html?slug=' + encodeURIComponent(item.slug) + '">Ver detalle</a>' +
          '  <button class="btn btn-outline-dark toggle-favorite" data-id="' + App.escapeHtml(item.id) + '" type="button">' +
          (isFavorite ? "Quitar favorito" : "Guardar favorito") +
          "</button>" +
          "</div>"
        : "") +
      "    </div>" +
      "  </article>" +
      "</div>"
    );
  };

  App.bindFavoriteButtons = function (scopeSelector, rerender) {
    $(document).off("click", scopeSelector + " .toggle-favorite");
    $(document).on("click", scopeSelector + " .toggle-favorite", function () {
      const id = $(this).data("id");
      window.LetteringStore.toggleFavorite(id);
      if (typeof rerender === "function") {
        rerender();
      }
    });
  };

  App.renderEmptyState = function (selector, title, text) {
    $(selector).removeClass("d-none").html(
      '<h3 class="h4 mb-2">' + App.escapeHtml(title) + "</h3>" +
      '<p class="mb-0">' + App.escapeHtml(text) + "</p>"
    );
  };

  $(function () {
    window.LetteringStore.initializeStorage();
    App.renderHeader();
    App.renderFooter();
  });

  window.LetteringApp = App;
})(window, jQuery);
