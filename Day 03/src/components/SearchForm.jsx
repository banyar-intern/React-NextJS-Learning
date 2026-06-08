import { useFormStatus } from "react-dom"
function SearchForm() {
    const search = (formData) => {
        const query = formData.get("query");
        alert(`You searched for '${query}'`)
    }
    
    return (
        <>
            <form action={search}>
                <input type="text" name="query" />
                <button type="submit">Search</button>
            </form>
        </>
    )
}

export default SearchForm