import { ExclamationCircleIcon } from "@heroicons/react/24/outline";

export default function ErrorModal({error , setError}){
    return <>
    
    <div className="absolute top-1/2 h-[50%] flex flex-col justify-center items-center left-1/2 transform -translate-x-1/2 -translate-y-1/2 p-4 bg-gray-800 text-white text-center rounded-lg w-[90%] sm:w-[400px]">
                    <div className="animate-ping mb-1">
          <ExclamationCircleIcon className="h-10 w-10 text-red-500" />
        </div>
              <p>{error}</p>
          
              <button
                onClick={() => setError(null)}
                className="mt-2 bg-red-700 text-white px-4 py-2 rounded"
              >
                Close
              </button>
            </div> 
    </>
}