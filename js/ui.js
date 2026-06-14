const IMAGEN_RESPALDO = "img/logo-pokedex.svg";

// Formatea el ID para que se vea como numero de Pokedex.
function formatearIdPokemon(id)
{
  return `#${String(id).padStart(3, "0")}`;
}

// Usa la imagen oficial. Si no existe, deja una imagen local.
function obtenerImagenPokemon(pokemon)
{
  return (
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.other.dream_world.front_default ||
    pokemon.sprites.front_default ||
    IMAGEN_RESPALDO
  );
}

// Muestra mensajes de carga o error.
function mostrarMensaje(elemento, mensaje, tipo = "info")
{
  elemento.className = tipo === "error" ? "status status--error" : "status";
  elemento.textContent = mensaje;
}

function limpiarMensaje(elemento)
{
  elemento.className = "status";
  elemento.textContent = "";
}

function mostrarCarga(contenedor)
{
  contenedor.innerHTML = Array.from({ length: 8 }, function()
  {
    return '<div class="skeleton" aria-hidden="true"></div>';
  }).join("");
}

// Crea el HTML de una card individual.
function crearCardPokemon(pokemon)
{
  const tipos = pokemon.types
    .map(function(item)
    {
      return `<span class="pokemon-card__type">${item.type.name}</span>`;
    })
    .join("");

  return `
    <article class="pokemon-card">
      <div class="pokemon-card__media">
        <img class="pokemon-card__image" src="${obtenerImagenPokemon(pokemon)}" alt="${pokemon.name}" loading="lazy" />
      </div>
      <div class="pokemon-card__body">
        <span class="pokemon-card__id">${formatearIdPokemon(pokemon.id)}</span>
        <h3 class="pokemon-card__name">${pokemon.name}</h3>
        <div class="pokemon-card__types">${tipos}</div>
      </div>
    </article>
  `;
}

// Inserta todas las cards en el contenedor.
function mostrarCardsPokemon(contenedor, pokemones)
{
  contenedor.innerHTML = pokemones.map(function(pokemon)
  {
    return crearCardPokemon(pokemon);
  }).join("");
}

// Boton para volver a intentar si falla la API.
function crearBotonReintentar(callback)
{
  const boton = document.createElement("button");
  boton.className = "retry-button";
  boton.type = "button";
  boton.textContent = "Reintentar";
  boton.addEventListener("click", callback);

  return boton;
}

// Controla el slider usando botones, puntos e intervalo automatico.
function inicializarSlider()
{
  const slides = [...document.querySelectorAll("[data-slide]")];
  const dots = [...document.querySelectorAll("[data-dot]")];
  const botonAnterior = document.querySelector("[data-prev]");
  const botonSiguiente = document.querySelector("[data-next]");

  let slideActivo = 0;
  let intervalo;

  function mostrarSlide(indice)
  {
    slideActivo = (indice + slides.length) % slides.length;

    slides.forEach(function(slide, slideIndex)
    {
      slide.classList.toggle("is-active", slideIndex === slideActivo);
    });

    dots.forEach(function(dot, dotIndex)
    {
      dot.classList.toggle("is-active", dotIndex === slideActivo);
    });
  }

  function iniciarIntervalo()
  {
    window.clearInterval(intervalo);
    intervalo = window.setInterval(function()
    {
      mostrarSlide(slideActivo + 1);
    }, 5000);
  }

  botonAnterior.addEventListener("click", function()
  {
    mostrarSlide(slideActivo - 1);
    iniciarIntervalo();
  });

  botonSiguiente.addEventListener("click", function()
  {
    mostrarSlide(slideActivo + 1);
    iniciarIntervalo();
  });

  dots.forEach(function(dot)
  {
    dot.addEventListener("click", function()
    {
      mostrarSlide(Number(dot.dataset.dot));
      iniciarIntervalo();
    });
  });

  iniciarIntervalo();
}
