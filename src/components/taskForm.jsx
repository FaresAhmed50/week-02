import {
    TASK_CATEGORIES,
    TASK_PRIORITIES,
    TASK_STATUSES,
} from '../data/tasks'
import {useState} from "react";

export const TaskForm = ({modelClose , onTaskChange}) => {


    const [counter , setCounter] = useState(121);

    const [formData, setFormData] = useState({
        taskName: '',
        taskDescription: '',
        status: 'created',
        category: 'Development',
        priority: 'medium',
        taskDueDate: '',
        id : ''
    })


    function handleChange() {
        const {name , value} = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    function handleSubmit(event) {
        event.preventDefault();
        setFormData((prev) => ({
            ...prev,
            id: counter
        }))
        setCounter(counter + 1)
        onTaskChange((prev) => [...prev , formData]);
        modelClose(() => false);
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <div className="task-form__field task-form__field--wide">
                <label htmlFor="task-name">Task name</label>
                <input
                    id="task-name"
                    name="taskName"
                    type="text"
                    placeholder="What needs to be done?"
                    value={formData.taskName}
                    onChange={handleChange}
                />
            </div>

            <div className="task-form__field task-form__field--wide">
                <div className="task-form__label-row">
                    <label htmlFor="task-description">Description</label>
                    <span>Optional</span>
                </div>
                <textarea
                    id="task-description"
                    name="taskDescription"
                    rows="4"
                    placeholder="Add useful details, notes, or next steps..."
                    value={formData.taskDescription}
                    onChange={handleChange}
                />
            </div>

            <div className="task-form__field">
                <label htmlFor="task-status">Status</label>
                <div className="task-form__select-wrap">
                    <select id="task-status" name="status" defaultValue="created" value={formData.status} onChange={handleChange}>
                        {TASK_STATUSES.map((status) => (
                            <option key={status.value} value={status.value}>
                                {status.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="task-form__field">
                <label htmlFor="task-category">Category</label>
                <div className="task-form__select-wrap">
                    <select id="task-category" name="category" defaultValue="Development" value={formData.category} onChange={handleChange}>
                        {TASK_CATEGORIES.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="task-form__field">
                <label htmlFor="task-priority">Priority</label>
                <div className="task-form__select-wrap">
                    <select id="task-priority" name="priority" defaultValue="medium" value={formData.priority} onChange={handleChange}>
                        {TASK_PRIORITIES.map((priority) => (
                            <option key={priority} value={priority}>
                                {priority.charAt(0).toUpperCase() + priority.slice(1)}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="task-form__field">
                <label htmlFor="task-due-date">Due date</label>
                <input id="task-due-date" name="taskDueDate" type="datetime-local" value={formData.taskDueDate} onChange={handleChange} />
            </div>

            <div className="task-form__actions task-form__field--wide">
                <button className="task-form__button task-form__button--secondary" type="button" onClick={() => modelClose(false)}>
                    Cancel
                </button>
                <button className="task-form__button task-form__button--primary" type="submit">
                    Create task
                </button>
            </div>
        </form>
    )
}
