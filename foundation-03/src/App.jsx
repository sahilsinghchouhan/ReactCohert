import './App.css'

// Reusable Component
function Shell({ title, children }) {

  return (

    <section
      style={{
        border: "2px solid black",
        padding: "20px",
        margin: "20px"
      }}
    >

      <h1>{title}</h1>

      {children}

    </section>
  )
}

function App() {

  return (
    <>

      <Shell title="React Learning">

        <h2>Hello Sahil</h2>

        <p>This is children content</p>

      </Shell>

      <Shell title="Second Card">

        <button>Click Me</button>

      </Shell>

    </>
  )
}

export default App