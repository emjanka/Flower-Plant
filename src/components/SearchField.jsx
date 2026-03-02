export default function SearchField({handleninput, filter}) {

    return (
        <input type="search" placeholder="Search by name..." value={filter} onChange={handleninput} className="search-field"/>
    )
    
}