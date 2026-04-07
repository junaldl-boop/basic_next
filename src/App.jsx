import Counter from './counter.jsx'

export default function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <h1>Learn React</h1>
        <p>This app is running. Scroll down for the counter.</p>
        <div className="links">
          <a href="https://react.dev" target="_blank" rel="noreferrer">React Docs</a>
          <a href="https://vitejs.dev" target="_blank" rel="noreferrer">Vite Docs</a>
        </div>        
      </section>
        <Counter />
    </main>
  )
}
