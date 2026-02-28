


export default function ErrorMessage({ message, retry }) {
    return (
        <div className="text-center p-4">
            <p className="text-red-600">
                {message}
            </p>
            <button
                onClick={retry}
                className="bg-blue-400 text-white px-4 py-2 rounded mt-3"
            >
                Retry
            </button>
        </div>

    )
}
