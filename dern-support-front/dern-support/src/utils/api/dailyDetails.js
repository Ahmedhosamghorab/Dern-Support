import axios from "axios"
async function fetchDetails(setDetails){
    const response = await axios.get("http://127.0.0.1:8000/api/dashboard/details")
    setDetails(response.data)
    return response.data
}
export default fetchDetails