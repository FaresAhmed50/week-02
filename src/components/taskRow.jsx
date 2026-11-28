const dueDateFormatter = new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
})

export const TaskRow = ({ task, statusLabel , ontaskchange}) => {


    function onComplete(taskId) {
        ontaskchange((prev) => {
            return prev.map((task) => {
                if (task.id === taskId) {
                    return {
                        ...task,
                        status: 'done',
                    }
                }

                return task
            })
        })
    }

    function onDelete(taskId) {
        ontaskchange((prev) => {
            return prev.filter((task) => {
                return task.id !== taskId
            })
        })
    }

    return (
        <article className="task-row" aria-label={`${task.taskName}, ${statusLabel}`}>
            <div className="task-row__name">
                <span
                    className={`task-row__status task-row__status--${task.status}`}
                    aria-label={statusLabel}
                    role="img"
                />
                <div>
                    <h3>{task.taskName}</h3>
                    <span>{task.id}</span>
                </div>
            </div>

            <span className="task-row__category">{task.category}</span>
            <span className={`task-row__priority task-row__priority--${task.priority}`}>
                {task.priority}
            </span>
            <time className="task-row__date" dateTime={task.taskDueDate}>
                {dueDateFormatter.format(new Date(task.taskDueDate))}
            </time>
            <div className="task-row__actions" role="group" aria-label={`Actions for ${task.taskName}`}>
                <button
                    className="task-row__action task-row__action--edit"
                    type="button"
                    aria-label={`Edit ${task.taskName}`}
                >
                    Edit
                </button>
                <button
                    className="task-row__action task-row__action--complete"
                    type="button"
                    aria-label={`Complete ${task.taskName}`}
                    onClick={() => onComplete(task.id)}
                >
                    Complete
                </button>
                <button
                    className="task-row__action task-row__action--delete"
                    type="button"
                    aria-label={`Delete ${task.taskName}`}
                    onClick={() => onDelete(task.id)}
                >
                    Delete
                </button>
            </div>
        </article>
    )
}
