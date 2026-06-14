const pokemonList = document.querySelector("[data-pokemon-list]");
const statusMessage = document.querySelector("[data-status]");
const refreshButton = document.querySelector("[data-refresh]");
const LIMITE_POKEMON = 20;

let offsetPokemon = 0;

// Funcion principal: carga los Pokemon y actualiza la pagina.
async function cargarPokemon()
{
  try
  {
    mostrarMensaje(statusMessage, "Cargando Pokemon...");
    mostrarCarga(pokemonList);
    refreshButton.disabled = true;

    const pokemones = await obtenerPokemon(LIMITE_POKEMON, offsetPokemon);

    mostrarCardsPokemon(pokemonList, pokemones);
    limpiarMensaje(statusMessage);
  }
  catch (error)
  {
    pokemonList.innerHTML = "";
    mostrarMensaje(statusMessage, "No fue posible cargar los Pokemon.", "error");
    statusMessage.append(crearBotonReintentar(cargarPokemon));

    console.error(error);
  }
  finally
  {
    refreshButton.disabled = false;
  }
}

// El boton Actualizar cambia el offset para traer otros 20 Pokemon.
function cargarNuevosPokemon()
{
  offsetPokemon = offsetPokemon + LIMITE_POKEMON;
  cargarPokemon();
}

refreshButton.addEventListener("click", cargarNuevosPokemon);

// Inicia el slider y carga las cards desde la API.
inicializarSlider();
cargarPokemon();
