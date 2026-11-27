export const Search = ({
    onchange
}) => {
    return (
        <div className="search">
            <label className="search__label" >Search tasks</label>

            <div className="search__field">
                <span className="search__icon" aria-hidden="true" />
                <input
                    className="search__input"
                    id='task-search'
                    name="search"
                    type="search"
                    placeholder='Search by title or description'
                    onChange={(e) => {onchange(e.target.value)}}
                />
            </div>
        </div>
    )
}
