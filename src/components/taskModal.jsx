import { TaskForm } from './taskForm'

export const TaskModal = ({status , onchange , ontaskchange}) => {

    if (status) {
        return (
            <div className="task-modal__backdrop">
                <section
                    className="task-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="task-modal-title"
                    aria-describedby="task-modal-description"
                >
                    <header className="task-modal__header">
                        <div>
                            <span className="task-modal__eyebrow">New task</span>
                            <h2 id="task-modal-title">Create a task</h2>
                            <p id="task-modal-description">
                                Add the details now. You can update them at any time.
                            </p>
                        </div>

                        <button className="task-modal__close" type="button" aria-label="Close task modal" onClick={() => onchange(false)}>
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </header>

                    <TaskForm  modelClose={onchange} onTaskChange={ontaskchange}/>
                </section>
            </div>
        )
    }

    return (
        <></>
    )
}
