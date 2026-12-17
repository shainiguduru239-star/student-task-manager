
import { useState, useEffect } from 'react'
import './App.css'

const API = 'https://student-task-manager-api-joor.onrender.com/api/tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  const [form, setForm] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'Medium',
    completed: false
  })

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      const response = await fetch(API)

      if (!response.ok) {
        throw new Error('Failed to fetch tasks')
      }

      const data = await response.json()
      setTasks(data)
      setError('')
    } catch (err) {
      setError('Cannot connect to backend. Check your server.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  // Add or update task
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.title.trim()) {
      alert('Please enter a task title')
      return
    }

    try {
      const url = editingId ? `${API}/${editingId}` : API
      const method = editingId ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      })

      if (!response.ok) {
        throw new Error('Unable to save task')
      }

      setForm({
        title: '',
        description: '',
        dueDate: '',
        priority: 'Medium',
        completed: false
      })

      setEditingId(null)
      fetchTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  // Edit task
  const handleEdit = (task) => {
    setEditingId(task._id)

    setForm({
      title: task.title || '',
      description: task.description || '',
      dueDate: task.dueDate
        ? task.dueDate.substring(0, 10)
        : '',
      priority: task.priority || 'Medium',
      completed: task.completed || false
    })

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Unable to delete task')
      }

      fetchTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  // Mark task completed or pending
  const toggleComplete = async (task) => {
    try {
      const response = await fetch(`${API}/${task._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...task,
          completed: !task.completed
        })
      })

      if (!response.ok) {
        throw new Error('Unable to update task')
      }

      fetchTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  const pending = tasks.filter(task => !task.completed).length
  const completed = tasks.filter(task => task.completed).length

  return (
    <div className="app">
      <header className="header">
        <h1>Student Task Manager</h1>
        <p>Organize your work. Achieve your goals.</p>
      </header>

      <main className="container">

        <section className="stats">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Pending Tasks</h3>
            <h2>{pending}</h2>
          </div>

          <div className="stat-card">
            <h3>Completed Tasks</h3>
            <h2>{completed}</h2>
          </div>
        </section>

        <section className="form-section">
          <h2>{editingId ? 'Edit Task' : 'Add New Task'}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Enter task title"
              value={form.title}
              onChange={handleChange}
              required
            />

            <textarea
              name="description"
              placeholder="Enter task description"
              value={form.description}
              onChange={handleChange}
            />

            <label>Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
            />

            <label>Priority</label>
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <button type="submit" className="submit-btn">
              {editingId ? 'Update Task' : 'Add Task'}
            </button>

            {editingId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditingId(null)
                  setForm({
                    title: '',
                    description: '',
                    dueDate: '',
                    priority: 'Medium',
                    completed: false
                  })
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </section>

        <section className="tasks-section">
          <h2>My Tasks</h2>

          {error && <p className="error">{error}</p>}

          {loading ? (
            <p>Loading tasks...</p>
          ) : tasks.length === 0 ? (
            <p>No tasks available. Add your first task!</p>
          ) : (
            <div className="task-list">
              {tasks.map(task => (
                <div className="task-card" key={task._id}>
                  <div className="task-top">
                    <h3 className={task.completed ? 'done' : ''}>
                      {task.title}
                    </h3>

                    <span className={`priority ${task.priority?.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </div>

                  <p>{task.description}</p>

                  <p>
                    Due Date: {
                      task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString()
                        : 'Not set'
                    }
                  </p>

                  <p>
                    Status: {task.completed ? 'Completed' : 'Pending'}
                  </p>

                  <div className="actions">
                    <button
                      onClick={() => toggleComplete(task)}
                      className="complete-btn"
                    >
                      {task.completed ? 'Mark Pending' : 'Complete'}
                    </button>

                    <button
                      onClick={() => handleEdit(task)}
                      className="edit-btn"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(task._id)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>
    </div>
  )
}

export default App
