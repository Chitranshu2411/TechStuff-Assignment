
'use client'

import { useState } from "react"

export default function PokemonDetails({
    pokemon
}) {
    const [active, setActive] = useState(
        pokemon?.types?.[0]?.type?.name
    )

    if (!pokemon) return null
    return (
        <div
            className="w-1/3 border p-4">
            <h2 className="font-bold text-xl mb-3">
                {pokemon.name}
            </h2>

            <div className="flex gap-2 mb-4">

                {

                    pokemon.types.map(t => (

                        <button
                            key={t.type.name}
                            onClick={() => setActive(t.type.name)}
                            className={`px-3 py-1 rounded ${active === t.type.name
                                    ? "bg-blue-500 text-white"
                                    : "bg-gray-200"
                                }`}>
                            {t.type.name}
                        </button>
                    ))
                }
            </div>
            <div>
                <p>
                    Game Indices :

                    {pokemon.game_indices.length}
                </p>
                <p>

                    Total Moves :

                    {pokemon.moves.length}

                </p>
            </div>
        </div>

    )
}