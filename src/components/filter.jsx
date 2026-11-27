import {TASK_STATUSES} from "../data/tasks.js";

export const Filter = ({ value , tasks , onchange}) => {

    return (
        <section className="filter" aria-labelledby="filter-title">
            <div className="filter__heading">
                <h2 id="filter-title">Filter tasks</h2>
                <span>120 tasks</span>
            </div>

            <div className="filter__options" role="group" aria-label="Task status">
                {TASK_STATUSES.map((status) => (
                    <button className={`filter__button ${value.toLowerCase() === status.value.toLowerCase() ? 'filter__button--active' : ''}`} type="button" aria-pressed="true" key={status.key}
                            onClick={() =>  onchange(status.value)}
                    >
                        {status.label}
                        <span>{tasks.filter((task) => task.status === status.value).length}</span>
                    </button>
                ))}
            </div>
        </section>
    )
}
