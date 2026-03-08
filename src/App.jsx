import './App.css'

const courseTitle = 'Web Development with React'

function App() {
  const studentName = 'Ahmed Sfar'

  const student = {
    name: 'Ahmed Sfar',
    age: 19,
    track: 'Frontend Track',
  }

  function sayHello() {
    return `Hello ${studentName}, keep building with React!`
  }

  return (
    <main style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>My First React Lab</h1>
      <p>Student name: {studentName}</p>
      <p>Course title: {courseTitle}</p>
      <p>Welcome to {courseTitle}, {studentName}!</p>

      <div style={{ margin: '1rem 0' }}>
        <label htmlFor="student-input">Write your name:</label>
        <input
          id="student-input"
          type="text"
          placeholder="Type your name here"
          style={{ marginLeft: '0.5rem' }}
        />
      </div>

      <h2>Student Object</h2>
      <p>Name: {student.name}</p>
      <p>Age: {student.age}</p>
      <p>Track: {student.track}</p>

      <h2>Function Output</h2>
      <p>{sayHello()}</p>

      {/* Reflection Questions
      One thing I understand well in this lab:
      - How to render JavaScript variables, object properties, and function results using JSX braces.

      One thing that is still confusing:
      - The best practice for deciding when to define data outside a component versus inside it.

      One mistake I made and fixed:
      - I first tried to use "for" in the label, then fixed it to "htmlFor" in JSX.
      */}
    </main>
  )
}

export default App
