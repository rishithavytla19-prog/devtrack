import { useState, useEffect } from "react"
import "./App.css"

function App() {
  const [page, setPage] = useState("Dashboard")
  const [time, setTime] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  const [notes, setNotes] = useState(
  localStorage.getItem("devtrack-notes") || ""
)
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("devtrack-tasks")

  if (savedTasks) {
    return JSON.parse(savedTasks)
  }

  return [
    { name: "Complete React project", completed: false },
    { name: "Solve 3 DSA problems", completed: true },
    { name: "Upload project to GitHub", completed: false }
  ]
})
const [newTask, setNewTask] = useState("")
  const toggleTask = (index) => {
  const updatedTasks = [...tasks]

  updatedTasks[index].completed =
    !updatedTasks[index].completed

  setTasks(updatedTasks)

  localStorage.setItem(
    "devtrack-tasks",
    JSON.stringify(updatedTasks)
  )
}
const deleteTask = (index) => {
  const updatedTasks = tasks.filter(
    (_, taskIndex) => taskIndex !== index
  )

  setTasks(updatedTasks)

  localStorage.setItem(
    "devtrack-tasks",
    JSON.stringify(updatedTasks)
  )
}
const addTask = () => {
  if (newTask.trim() === "") return

  const updatedTasks = [
    ...tasks,
    {
      name: newTask,
      completed: false
    }
  ]

  setTasks(updatedTasks)

  localStorage.setItem(
    "devtrack-tasks",
    JSON.stringify(updatedTasks)
  )

  setNewTask("")
}
  useEffect(() => {
  if (!running) return

  const timer = setInterval(() => {
    setTime((previousTime) => {
      if (previousTime <= 1) {
        setRunning(false)
        return 0
      }

      return previousTime - 1
    })
  }, 1000)

  return () => clearInterval(timer)
}, [running])

  const resetTimer = () => {
  setRunning(false)
  setTime(25 * 60)
}
 const [problems, setProblems] = useState(() => {
  const savedProblems = localStorage.getItem("devtrack-problems")

  if (savedProblems) {
    return JSON.parse(savedProblems)
  }

  return [
    { name: "Two Sum", topic: "Array", solved: true },
    { name: "3Sum", topic: "Array", solved: true },
    { name: "Binary Search", topic: "Binary Search", solved: false },
    { name: "Valid Parentheses", topic: "Stack", solved: false },
    { name: "Merge Sort", topic: "Sorting", solved: false }
  ]
})
  const [newProblem, setNewProblem] = useState("")
  const [topic, setTopic] = useState("Array")

 const toggleProblem = (index) => {
  const updated = [...problems]

  updated[index].solved = !updated[index].solved

  setProblems(updated)

  localStorage.setItem(
    "devtrack-problems",
    JSON.stringify(updated)
  )
}
  const deleteProblem = (index) => {
  const updatedProblems = problems.filter(
    (_, problemIndex) => problemIndex !== index
  )

  setProblems(updatedProblems)

  localStorage.setItem(
    "devtrack-problems",
    JSON.stringify(updatedProblems)
  )
}

 const addProblem = () => {
  if (newProblem.trim() === "") return

  const updatedProblems = [
    ...problems,
    {
      name: newProblem,
      topic: topic,
      solved: false
    }
  ]

  setProblems(updatedProblems)

  localStorage.setItem(
    "devtrack-problems",
    JSON.stringify(updatedProblems)
  )

  setNewProblem("")
}

  const solvedCount = problems.filter(problem => problem.solved).length

  const menu = [
    "Dashboard",
    "DSA Tracker",
    "Projects",
    "Study Timer",
    "Notes"
  ]

  return (
    <div className="app">

      <aside className="sidebar">
        <h1>DevTrack</h1>

        <nav>
          {menu.map(item => (
            <div
              key={item}
              className={`nav-item ${page === item ? "active" : ""}`}
              onClick={() => setPage(item)}
            >
              {item === "Dashboard" && "📊 "}
              {item === "DSA Tracker" && "💻 "}
              {item === "Projects" && "📁 "}
              {item === "Study Timer" && "⏱️ "}
              {item === "Notes" && "📝 "}
              {item}
            </div>
          ))}
        </nav>
      </aside>

      <main className="main">

        {page === "Dashboard" && (
          <>
            <header>
              <div>
                <h2>Welcome back! 👋</h2>
                <p>Keep learning. Keep building. Keep improving.</p>
              </div>

              <div className="profile">A</div>
            </header>

            <section className="stats">

              <div className="stat-card">
                <span>💻</span>
                <h3>{solvedCount}</h3>
                <p>Problems Solved</p>
              </div>

              <div className="stat-card">
                <span>⏱️</span>
                <h3>18h</h3>
                <p>Study Hours</p>
              </div>

              <div className="stat-card">
                <span>🔥</span>
                <h3>7</h3>
                <p>Day Streak</p>
              </div>

              <div className="stat-card">
                <span>🚀</span>
                <h3>4</h3>
                <p>Projects</p>
              </div>

            </section>

            <section className="content">

              <div className="panel">
                <h3>Today's Progress</h3>

                <div className="progress-item">
                  <div>
                    <span>DSA Practice</span>
                    <b>70%</b>
                  </div>

                  <div className="progress">
                    <div className="progress-bar dsa"></div>
                  </div>
                </div>

                <div className="progress-item">
                  <div>
                    <span>Web Development</span>
                    <b>50%</b>
                  </div>

                  <div className="progress">
                    <div className="progress-bar web"></div>
                  </div>
                </div>

                <div className="progress-item">
                  <div>
                    <span>Project Work</span>
                    <b>80%</b>
                  </div>

                  <div className="progress">
                    <div className="progress-bar project"></div>
                  </div>
                </div>
              </div>

              <div className="panel">
                <h3>Quick Actions</h3>

                <button onClick={() => setPage("DSA Tracker")}>
                  💻 Practice DSA
                </button>

                <button onClick={() => setPage("Projects")}>
                  🚀 View Projects
                </button>

                <button onClick={() => setPage("Study Timer")}>
                  ⏱️ Start Study Timer
                </button>
              </div>

            </section>
          </>
        )}

        {page === "DSA Tracker" && (
          <>
            <header>
              <div>
                <h2>DSA Tracker 💻</h2>
                <p>Track the coding problems,topics, and progress. </p>
              </div>

              <div className="dsa-count">
                {solvedCount}/{problems.length} Solved
              </div>
            </header>

            <section className="add-problem">

              <input
                type="text"
                placeholder="Enter problem name..."
                value={newProblem}
                onChange={(e) => setNewProblem(e.target.value)}
              />

              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              >
                <option>Array</option>
                <option>String</option>
                <option>Linked List</option>
                <option>Stack</option>
                <option>Queue</option>
                <option>Tree</option>
                <option>Graph</option>
                <option>Sorting</option>
                <option>Binary Search</option>
                <option>Dynamic Programming</option>
              </select>

              <button onClick={addProblem}>
                + Add Problem
              </button>

            </section>

            <section className="problem-list">

              <div className="list-header">
                <span>Problem</span>
                <span>Topic</span>
                <span>Status</span>
              </div>

       {problems.map((problem, index) => (
  <div className="problem-row" key={index}>

    <span className="problem-name">
      {problem.name}
    </span>

    <span className="topic">
      {problem.topic}
    </span>

    <button
      className={problem.solved ? "solved" : "unsolved"}
      onClick={() => toggleProblem(index)}
    >
      {problem.solved ? "✓ Solved" : "Mark Solved"}
    </button>

    <button
      className="delete-problem"
      onClick={() => deleteProblem(index)}
    >
      🗑️
    </button>

  </div>
))}

            </section>
          </>
        )}

       {page === "Projects" && (
  <>
    <header>
      <div>
        <h2>My Projects 🚀</h2>
        <p>Track your development projects and tasks.</p>
      </div>
    </header>

    <section className="project-grid">

      <div className="project-card">
        <h3>DevTrack</h3>
        <p>
          Developer productivity dashboard built with React.
        </p>
        <span>React</span>
      </div>

      <div className="project-card">
        <h3>Portfolio Website</h3>
        <p>
          Personal portfolio website for showcasing skills.
        </p>
        <span>HTML / CSS / JS</span>
      </div>

      <div className="project-card">
        <h3>Task Manager</h3>
        <p>
          A productivity application for managing daily tasks.
        </p>
        <span>JavaScript</span>
      </div>

    </section>

    <section className="tasks-panel">

      <h3>Today's Tasks 📋</h3>
      <div className="task-input">

  <input
    type="text"
    placeholder="Add a new task..."
    value={newTask}
    onChange={(e) => setNewTask(e.target.value)}
  />

  <button onClick={addTask}>
    + Add Task
  </button>

</div>

      {tasks.map((task, index) => (
  <div className="task" key={index}>

    <input
      type="checkbox"
      checked={task.completed}
      onChange={() => toggleTask(index)}
    />

    <span className={task.completed ? "task-done" : ""}>
      {task.name}
    </span>

    <button
      className="delete-task"
      onClick={() => deleteTask(index)}
    >
      🗑️
    </button>

  </div>
))}

    </section>
  </>
)}
        {page === "Study Timer" && (
  <>
    <header>
      <div>
        <h2>Study Timer ⏱️ Focus Mode</h2>
        <p>Focus on your work and track your study sessions.</p>
      </div>
    </header>

    <div className="timer-box">

      <h1>
        {String(Math.floor(time / 60)).padStart(2, "0")}:
        {String(time % 60).padStart(2, "0")}
      </h1>

      <p>Pomodoro Session</p>

      <div className="timer-buttons">

        <button onClick={() => setRunning(true)}>
          ▶ Start
        </button>

        <button onClick={() => setRunning(false)}>
          ⏸ Pause
        </button>

        <button onClick={resetTimer}>
          🔄 Reset
        </button>

      </div>

    </div>
  </>
)}

        {page === "Notes" && (
  <>
    <header>
      <div>
        <h2>Notes 📝</h2>
        <p>Keep your important learning notes here.</p>
      </div>
    </header>

    <div className="notes-box">

      <textarea
        placeholder="Write your notes here..."
        value={notes}
        onChange={(e) => {
          setNotes(e.target.value)
          localStorage.setItem("devtrack-notes", e.target.value)
        }}
      ></textarea>

      <p className="save-message">
        ✓ Notes are saved automatically
      </p>

    </div>
  </>
)}

      </main>

    </div>
  )
}

export default App