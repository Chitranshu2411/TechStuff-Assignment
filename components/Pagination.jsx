export default function Pagination({
    page, 
    totalPages,
    setPage
}){

    return(
        <div className="flex justify-center gap-4 mt-5">
            <button
            disabled={page===1}
            onClick={()=>setPage(p=>p-1)}
            className="bg-gray-200 px-4 py-2 rounded disabled:opacity-40"
            >
                Previous
                
            </button>
            <span>
                Page {page} of { totalPages}
            </span>

            <button
            disabled={page===totalPages}
            onClick={()=>setPage(p=>p+1)}
            className="bg-gray-200 px-4 py-4 rounded disabled:opacity-40"
            >
                Next
                
            </button>

        </div>
    )
}