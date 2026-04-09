(function (window, $) {
  function parseTags(value) {
    return (value || "")
      .split(",")
      .map(function (tag) { return tag.trim(); })
      .filter(Boolean);
  }

  function setMessage(type, text) {
    $("#admin-message").html('<div class="alert alert-' + type + ' mb-0">' + window.LetteringApp.escapeHtml(text) + "</div>");
  }

  function clearMessage() {
    $("#admin-message").empty();
  }

  function fillForm(item) {
    $("#item-id").val(item.id);
    $("#title").val(item.title);
    $("#category").val(item.category);
    $("#style").val(item.style);
    $("#image").val(item.image);
    $("#description").val(item.description);
    $("#tags").val((item.tags || []).join(", "));
    $("#featured").prop("checked", !!item.featured);
    $(".admin-panel h2.h3").first().text("Editar pieza");
    $("#cancel-edit").removeClass("d-none");
    $("html, body").animate({ scrollTop: 0 }, 300);
  }

  function resetForm() {
    $("#item-form")[0].reset();
    $("#item-id").val("");
    $(".admin-panel h2.h3").first().text("Nueva pieza");
    $("#cancel-edit").addClass("d-none");
  }

  function renderList() {
    const items = window.LetteringStore.getItems().sort(function (a, b) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    $("#admin-count").text(items.length);

    if (!items.length) {
      $("#admin-list").html('<div class="empty-state"><h3 class="h4 mb-2">No hay piezas registradas</h3><p class="mb-0">Agrega tu primera pieza desde el formulario.</p></div>');
      return;
    }

    const html = items.map(function (item) {
      return (
        '<div class="admin-item">' +
        '  <div class="admin-item-header">' +
        "    <div>" +
        '      <div class="d-flex flex-wrap gap-2 align-items-center mb-2">' +
        '        <span class="badge text-bg-light border">' + window.LetteringApp.escapeHtml(item.category) + "</span>" +
        (item.featured ? '<span class="badge text-bg-dark">Destacada</span>' : "") +
        "      </div>" +
        '      <div class="admin-item-title">' + window.LetteringApp.escapeHtml(item.title) + "</div>" +
        '      <p class="admin-item-copy mt-2">' + window.LetteringApp.escapeHtml(item.description) + "</p>" +
        '      <p class="small text-body-secondary mb-0">' + window.LetteringApp.escapeHtml(item.style) + " · " + window.LetteringApp.formatDate(item.createdAt) + "</p>" +
        "    </div>" +
        '    <div class="d-flex gap-2">' +
        '      <button class="btn btn-sm btn-outline-dark edit-item" data-id="' + window.LetteringApp.escapeHtml(item.id) + '" type="button">Editar</button>' +
        '      <button class="btn btn-sm btn-outline-danger delete-item" data-id="' + window.LetteringApp.escapeHtml(item.id) + '" type="button">Eliminar</button>' +
        "    </div>" +
        "  </div>" +
        '  <div class="tag-list">' + window.LetteringApp.renderTags(item.tags) + "</div>" +
        "</div>"
      );
    }).join("");

    $("#admin-list").html(html);
  }

  function getFormPayload() {
    return {
      id: $("#item-id").val() || undefined,
      title: $("#title").val().trim(),
      category: $("#category").val().trim(),
      style: $("#style").val().trim(),
      image: $("#image").val().trim(),
      description: $("#description").val().trim(),
      tags: parseTags($("#tags").val()),
      featured: $("#featured").is(":checked"),
      createdAt: $("#item-id").val()
        ? (window.LetteringStore.getItemById($("#item-id").val()) || {}).createdAt
        : undefined
    };
  }

  $(function () {
    renderList();

    $("#item-form").on("submit", function (event) {
      event.preventDefault();
      clearMessage();

      const payload = getFormPayload();
      window.LetteringStore.upsertItem(payload);
      renderList();
      resetForm();
      setMessage("success", "La pieza se guardo correctamente en localStorage.");
    });

    $(document).on("click", ".edit-item", function () {
      const item = window.LetteringStore.getItemById($(this).data("id"));
      if (item) {
        fillForm(item);
        clearMessage();
      }
    });

    $(document).on("click", ".delete-item", function () {
      const id = $(this).data("id");
      window.LetteringStore.deleteItem(id);
      renderList();
      resetForm();
      setMessage("warning", "La pieza se elimino del catalogo local.");
    });

    $("#cancel-edit").on("click", function () {
      resetForm();
      clearMessage();
    });

    $("#reset-data").on("click", function () {
      window.LetteringStore.resetToDefaults();
      renderList();
      resetForm();
      setMessage("info", "Se restauro el dataset inicial.");
    });
  });
})(window, jQuery);
