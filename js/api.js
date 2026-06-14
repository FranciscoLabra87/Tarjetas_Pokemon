const API_URL = "https://pokeapi.co/api/v2/pokemon";

// Trae el detalle de un Pokemon para obtener su imagen y tipos.
async function obtenerDetallePokemon(url)
{
  const respuesta = await fetch(url);

  if (!respuesta.ok)
  {
    throw new Error(`No se pudo cargar el detalle desde ${url}`);
  }

  return respuesta.json();
}

// Consume el endpoint principal usando limite y offset.
async function obtenerPokemon(limite = 20, offset = 0)
{
  const respuesta = await fetch(`${API_URL}?limit=${limite}&offset=${offset}`);

  if (!respuesta.ok)
  {
    throw new Error("La API no respondio correctamente.");
  }

  const datos = await respuesta.json();
  const detalles = datos.results.map(function(pokemon)
  {
    return obtenerDetallePokemon(pokemon.url);
  });

  return Promise.all(detalles);
}
