
import { useState } from 'react'
import './App.css'

type Task = {
  id: number
  title: string
  description: string
  priority: 'Low' | 'Medium' | 'High'
  status: 'Pending' | 'In Progress' | 'Completed'
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState('All')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Task['priority']>('Medium')
  const [showForm, setShowForm] = useState(false)

  const completed = tasks.filter(t => t.status === 'Completed').length
  const pending = tasks.filter(t => t.status === 'Pending').length

  const visibleTasks = tasks.filter(task =>
    filter === 'All' || task.status === filter
  )

  function addTask() {
    if (!title.trim()) return

    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      priority,
      status: 'Pending'
    }

    setTasks(previous => [...previous, newTask])
    setTitle('')
    setDescription('')
    setPriority('Medium')
    setShowForm(false)
  }

  function updateStatus(id: number, status: Task['status']) {
    setTasks(previous =>
      previous.map(task =>
        task.id === id ? { ...task, status } : task
      )
    )
  }

  function deleteTask(id: number) {
    setTasks(previous => previous.filter(task => task.id !== id))
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>TaskFlow</h2>
        <p>WORKSPACE</p>
        <nav>
          <a className="active">Dashboard</a>
          <a>My Tasks</a>
        </nav>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>Dashboard</h1>
            <p>Organize your work and track your progress.</p>
          </div>
          <button onClick={() => setShowForm(!showForm)}>
            + Add Task
          </button>
        </header>

        <section className="stats">
          <article>
            <span>Total Tasks</span>
            <h2>{tasks.length}</h2>
          </article>
          <article>
            <span>Pending</span>
            <h2>{pending}</h2>
          </article>
          <article>
            <span>Completed</span>
            <h2>{completed}</h2>
          </article>
        </section>

        {showForm && (
          <section className="task-form">
            <h2>Create a Task</h2>
            <input
              placeholder="Task title"
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
            <select
              value={priority}
              onChange={e => setPriority(e.target.value as Task['priority'])}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
            <button onClick={addTask}>Save Task</button>
          </section>
        )}

        <section className="task-section">
          <div className="task-heading">
            <h2>My Tasks</h2>
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          {visibleTasks.length === 0 ? (
            <p className="empty">No tasks found. Create your first task.</p>
          ) : (
            visibleTasks.map(task => (
              <article className="task-card" key={task.id}>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                  <small>Priority: {task.priority}</small>
                  <p>Status: {task.status}</p>
                </div>

                <div className="task-actions">
                  <select
                    value={task.status}
                    onChange={e =>
                      updateStatus(task.id, e.target.value as Task['status'])
                    }
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                  <button onClick={() => deleteTask(task.id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    </div>
  )
}

export default App
