"use client"

import { useEffect, useState } from "react"

import Pagination from "./Pagination"
import Loader from "./Loader"
import ErrorMessage from "./ErrorMessage"
import PokemonDetails from "./PokemonDetails"

export default function PokemonTable() {
    const limit = 20

    const [page, setPage] = useState(1)

    const [data, setData] = useState([])

    const [count, setCount] = useState(0)

    const [loading, setLoading] = useState(false)

    const [error, setError] = useState(null)

    const [selected, setSelected] = useState(null)

    async function fetchPokemon() {
        try {

            setLoading(true)
            setError(null)

            const offset = (page - 1) * limit
            const res = await fetch(
                `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
            )

            if (!res.ok) {
                throw new Error("Failed Fetch")
            }

            const json = await res.json()

            setData(json.results)

            setCount(json.count)
        } catch (err) {
            setError(err.message)
        }
        finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchPokemon()
    }, [page]
    )

    async function handleClick(url) {

        try {

            setLoading(true)

            const res = await fetch(url)

            if (!res.ok) {

                throw Error()

            }

            const detail = await res.json()

            setSelected(detail)

        } catch {

            setError("Details failed")

        }
        finally {

            setLoading(false)

        }

    }

    const totalPages = Math.ceil(count / limit)


    return (

        <div className="flex gap-5">

            <div className="w-2/3">

                {loading && <Loader />}

                {error &&

                    <ErrorMessage
                        message={error}
                        retry={fetchPokemon}
                    />

                }


                <table className="w-full border">

                    <thead>

                        <tr className="bg-gray-200">

                            <th className="p-2">

                                Sr No

                            </th>

                            <th>

                                Pokemon Name

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            data.map((poke, index) => (

                                <tr
                                    key={poke.name}
                                    className="border hover:bg-gray-100">

                                    <td className="p-2">

                                        {(page - 1) * limit + index + 1}

                                    </td>

                                    <td
                                        onClick={() => handleClick(poke.url)}
                                        className="cursor-pointer text-blue-600">

                                        {poke.name}

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>


                <Pagination

                    page={page}
                    setPage={setPage}
                    totalPages={totalPages}

                />

            </div>


            {/* Right Panel */}

            {selected &&

                <PokemonDetails

                    pokemon={selected}

                />

            }

        </div>

    )

}