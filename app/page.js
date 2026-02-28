import PokemonTable from "@/components/PokemonTable";


export default function Home() {
  return(
        <div className="p-6">
         
         <h1 className="text-3xl font-bold mb-6">
            Pokemon data Explore

         </h1>

         <PokemonTable/>

        </div>
    )
}
