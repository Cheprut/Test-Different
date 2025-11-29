const API_URL = 'https://pokeapi.co/api/v2';

const getPokemonbyID = async(id) =>{

    const response = await fetch(`${API_URL}/pokemon/${id}`)
    return await response.json()
} 

export default getPokemonbyID; 