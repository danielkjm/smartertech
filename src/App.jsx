import { useState } from 'react'
import './App.css'

const STATIC_QUESTIONS = [
  'What percentage does the plan cover for diagnostic lab services?',
  'Is prior authorization required for outpatient imaging?',
  'What is the specialist co-pay amount for in-network visits?',
  'Are telehealth visits covered under this policy?',
  'What is the current deductible remaining for this member?',
]

const INITIAL_NODES = STATIC_QUESTIONS.slice(0, 2).map((question, index) => ({
  id: index + 1,
  question,
}))

function LucideIcon({ children, className, size = 16 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function PlusIcon({ className, size }) {
  return (
    <LucideIcon className={className} size={size}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </LucideIcon>
  )
}

function CircleHelpIcon({ className, size }) {
  return (
    <LucideIcon className={className} size={size}>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </LucideIcon>
  )
}

function App() {
  const [nodes, setNodes] = useState(INITIAL_NODES)
  const [nextQuestionIndex, setNextQuestionIndex] = useState(INITIAL_NODES.length)

  const handleAddNode = () => {
    const question = STATIC_QUESTIONS[nextQuestionIndex % STATIC_QUESTIONS.length]

    setNodes((currentNodes) => [
      ...currentNodes,
      {
        id: currentNodes.length + 1,
        question,
      },
    ])

    setNextQuestionIndex((currentIndex) => currentIndex + 1)
  }

  return (
    <main className="workflow-page">
      <section className="workflow-shell">
        <header className="workflow-header">
          <h1>Workflow Builder</h1>

          <button type="button" className="add-node-button" onClick={handleAddNode}>
            <PlusIcon size={14} />
            Add Node
          </button>
        </header>

        <div className="workflow-canvas">
          <div className="workflow-sequence" aria-label="Workflow sequence">
            {nodes.map((node, index) => {
              const isLastNode = index === nodes.length - 1

              return (
                <article className="workflow-item" key={node.id}>
                  <section className="workflow-node" aria-label={`Question node ${node.id}`}>
                    <span className="node-handle node-handle-top" aria-hidden="true" />

                    <div className="node-title-row">
                      <CircleHelpIcon className="node-icon" size={15} />
                      <h2>Question</h2>
                    </div>

                    <p>{node.question}</p>

                    <span className="node-handle node-handle-bottom" aria-hidden="true" />
                  </section>

                  {!isLastNode && (
                    <div className="workflow-edge" aria-hidden="true">
                      <span className="edge-line" />
                      <span className="edge-arrowhead" />
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
