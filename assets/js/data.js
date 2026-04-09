(function (window) {
  const defaultItems = [
    {
      id: "item-001",
      title: "Editorial Bloom",
      slug: "editorial-bloom",
      category: "Editorial",
      style: "Brush Script",
      description: "Pieza pensada para portada y campana visual con trazos organicos y composicion en capas.",
      image: "assets/img/samples/sample-1.svg",
      tags: ["brush", "cover", "display"],
      featured: true,
      createdAt: "2026-04-02T10:00:00.000Z"
    },
    {
      id: "item-002",
      title: "Urban Curves",
      slug: "urban-curves",
      category: "Poster",
      style: "Bold Script",
      description: "Serie de lettering para afiche cultural con alto contraste, ritmo visual y remates expresivos.",
      image: "assets/img/samples/sample-2.svg",
      tags: ["poster", "event", "bold"],
      featured: true,
      createdAt: "2026-04-01T14:30:00.000Z"
    },
    {
      id: "item-003",
      title: "Golden Flourish",
      slug: "golden-flourish",
      category: "Branding",
      style: "Calligraphic",
      description: "Sistema visual para marca boutique con curvas elegantes, detalles finos y acabado artesanal.",
      image: "assets/img/samples/sample-3.svg",
      tags: ["branding", "luxury", "calligraphy"],
      featured: false,
      createdAt: "2026-03-30T09:15:00.000Z"
    },
    {
      id: "item-004",
      title: "Mono Verse",
      slug: "mono-verse",
      category: "Experimental",
      style: "Condensed Display",
      description: "Exploracion tipografica con composicion modular y tono contemporaneo para piezas digitales.",
      image: "assets/img/samples/sample-4.svg",
      tags: ["experimental", "display", "digital"],
      featured: true,
      createdAt: "2026-03-28T17:00:00.000Z"
    }
  ];

  window.LetteringData = {
    defaultItems: defaultItems
  };
})(window);
