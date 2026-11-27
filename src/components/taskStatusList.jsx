import { TASK_STATUSES } from '../data/tasks'
import { TaskRow } from './taskRow'

export const TaskStatusList = ({ tasks , ontaskchange }) => {

    return (
        <div className="status-list">
            <div className="task-table-heading" aria-hidden="true">
                <span>Task name</span>
                <span>Category</span>
                <span>Priority</span>
                <span>Due date</span>
                <span>Actions</span>
            </div>

            {TASK_STATUSES.map((status) => {
                const statusTasks = tasks.filter((task) => task.status === status.value)

                return (
                    <section
                        className={`status-group status-group--${status.value}`}
                        key={status.value}
                        aria-labelledby={`status-${status.value}`}
                    >
                        <header className="status-group__header">
                            <h2 id={`status-${status.value}`}>
                                <span className="status-group__marker" aria-hidden="true" />
                                {status.label}
                            </h2>
                            <span className="status-group__count">{statusTasks.length}</span>
                        </header>

                        <div className="status-group__rows">
                            {statusTasks.map((task) => (
                                <TaskRow key={task.id} task={task} statusLabel={status.label} ontaskchange={ontaskchange} />
                            ))}
                        </div>
                    </section>
                )
            })}
        </div>
    )
}
