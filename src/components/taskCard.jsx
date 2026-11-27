export const TaskCard = ({
    title,
    description,
    category,
    dueDate,
    dateTime,
    status = 'created',
}) => {
    const completed = status === 'done'

    return (
        <article
            className={`task-card${completed ? ' task-card--completed' : ''}`}
            aria-label={`${title}, ${completed ? 'completed' : 'active'}`}
        >
            <div className="task-card__main">
                <span className="task-card__check" aria-hidden="true">
                    {completed ? '✓' : ''}
                </span>

                <div className="task-card__content">
                    <h3>{title}</h3>
                    <p>{description}</p>

                    <div className="task-card__meta">
                        <span className="task-card__category">{category}</span>
                        <span>{status}</span>
                        <time dateTime={dateTime}>{dueDate}</time>
                    </div>
                </div>
            </div>

            <div className="task-card__actions" role="group" aria-label={`Actions for ${title}`}>
                <button type="button">Edit</button>
                <button className="task-card__complete" type="button">Complete</button>
                <button className="task-card__delete" type="button">Delete</button>
            </div>
        </article>
    )
}
