import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import QuestionCard from './components/QuestionCard'

const question = {
  
    id: 1,
    text: 'What does console.log("10" + 5) print?',
    options: ["15", '"105"', "5", "An error"],
    correctIndex: 1,
  
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <QuestionCard question={question}
     />
    </>
  )
}

export default App
