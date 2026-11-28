import { Filter } from '../components/filter'
import { Search } from '../components/search'
import { TaskStatusList } from '../components/taskStatusList'
import { tasks as TasksData } from '../data/tasks'
import {useEffect, useState} from "react";
import {TaskModal} from "../components/taskModal.jsx";

export const Tasks = () => {

    console.log("tasks page rendered")

    const [tasks , setTasks] = useState(() => {
        try {
            console.log("from local storage");
            const savedTasks = localStorage.getItem("TasksData");
            return savedTasks ? JSON.parse(savedTasks) : TasksData
        } catch (e) {
            console.log("error while parsing tasks from local storage", e);
            return TasksData
        }
    });
    const [search , setSearch] = useState('');
    const [filter , setFilter] = useState('Created');
    const [isModalOpen , setIsModalOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem("TasksData", JSON.stringify(tasks))
    }, [tasks]);


    const searchedTasks = tasks.filter((task) => {
        return (
            task.taskName.toLowerCase().includes(search.toLowerCase()) ||
            task.taskDescription.toLowerCase().includes(search.toLowerCase())
        )
    });

    const filteredTasks = searchedTasks.filter((task) => {
      return (
             filter === 'All' || task.status.toLowerCase().includes(filter.toLowerCase())
      )
    })


    return (
        <main className="tasks-page">
            <section className="tasks-shell" aria-labelledby="page-title">
                <header className="tasks-header">
                    <p className="tasks-header__date">Friday, November 27</p>
                    <h1 id="page-title">My tasks</h1>
                    <p>Keep the important work in view and make steady progress.</p>

                    <div>
                        <button onClick={() => setIsModalOpen(true)} type="button">
                            create new task
                        </button>
                    </div>
                </header>

                <div className="tasks-controls">
                    <Search value={search} onchange={setSearch}/>
                    <Filter tasks={searchedTasks} value={filter} onchange={setFilter}/>
                </div>

                <section className="tasks-list" aria-labelledby="tasks-list-title">
                    <div className="tasks-list__heading">
                        <h2 id="tasks-list-title">All tasks</h2>
                        <span>120 items</span>
                    </div>

                    <TaskStatusList tasks={filteredTasks} ontaskchange={setTasks} />
                </section>
            </section>

            <TaskModal status={isModalOpen} onchange={setIsModalOpen} ontaskchange={setTasks} />
        </main>
    )
}
