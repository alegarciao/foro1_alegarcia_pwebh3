(function (window) {
  const STORAGE_KEYS = {
    items: "lettering_items",
    favorites: "lettering_favorites",
    settings: "lettering_settings"
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function parseJson(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function initializeStorage() {
    const hasItems = !!localStorage.getItem(STORAGE_KEYS.items);
    const hasFavorites = !!localStorage.getItem(STORAGE_KEYS.favorites);

    if (!hasItems) {
      localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(clone(window.LetteringData.defaultItems)));
    }

    if (!hasFavorites) {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify([]));
    }
  }

  function getItems() {
    initializeStorage();
    return parseJson(localStorage.getItem(STORAGE_KEYS.items), []);
  }

  function saveItems(items) {
    localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(items));
  }

  function getItemById(id) {
    return getItems().find(function (item) {
      return item.id === id;
    });
  }

  function getItemBySlug(slug) {
    return getItems().find(function (item) {
      return item.slug === slug;
    });
  }

  function getFavorites() {
    initializeStorage();
    return parseJson(localStorage.getItem(STORAGE_KEYS.favorites), []);
  }

  function saveFavorites(ids) {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(ids));
  }

  function isFavorite(id) {
    return getFavorites().includes(id);
  }

  function toggleFavorite(id) {
    const favorites = getFavorites();
    const nextFavorites = favorites.includes(id)
      ? favorites.filter(function (favoriteId) { return favoriteId !== id; })
      : favorites.concat(id);

    saveFavorites(nextFavorites);
    return nextFavorites;
  }

  function createSlug(title) {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  }

  function buildId() {
    return "item-" + Date.now();
  }

  function upsertItem(payload) {
    const items = getItems();
    const now = new Date().toISOString();
    const nextItem = {
      id: payload.id || buildId(),
      title: payload.title,
      slug: createSlug(payload.title),
      category: payload.category,
      style: payload.style,
      description: payload.description,
      image: payload.image,
      tags: payload.tags || [],
      featured: !!payload.featured,
      createdAt: payload.createdAt || now
    };

    const index = items.findIndex(function (item) {
      return item.id === nextItem.id;
    });

    if (index >= 0) {
      items[index] = nextItem;
    } else {
      items.unshift(nextItem);
    }

    saveItems(items);
    return nextItem;
  }

  function deleteItem(id) {
    const nextItems = getItems().filter(function (item) {
      return item.id !== id;
    });
    saveItems(nextItems);
    saveFavorites(getFavorites().filter(function (favoriteId) {
      return favoriteId !== id;
    }));
  }

  function resetToDefaults() {
    localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(clone(window.LetteringData.defaultItems)));
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify([]));
  }

  window.LetteringStore = {
    keys: STORAGE_KEYS,
    initializeStorage: initializeStorage,
    getItems: getItems,
    saveItems: saveItems,
    getItemById: getItemById,
    getItemBySlug: getItemBySlug,
    getFavorites: getFavorites,
    saveFavorites: saveFavorites,
    isFavorite: isFavorite,
    toggleFavorite: toggleFavorite,
    createSlug: createSlug,
    upsertItem: upsertItem,
    deleteItem: deleteItem,
    resetToDefaults: resetToDefaults
  };
})(window);
