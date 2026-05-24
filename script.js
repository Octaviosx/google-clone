const input = document.getElementById("searchInput");

  // Buscar al presionar ENTER
  input.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
      searchGoogle();
    }
  });

  // Botón Buscar con Google
  function searchGoogle() {
    const query = input.value.trim();

    if (query !== "") {

      // Redirige cambiando la URL
      window.location.href =
        `https://google.com/search?q=${encodeURIComponent(query)}`;
    }
  }

  // Botón Voy a tener suerte
  function luckySearch() {
    const query = input.value.trim();

    if (query !== "") {

      window.location.href =
        `https://google.com/search?btnI=I&q=${encodeURIComponent(query)}`;
    }
  }