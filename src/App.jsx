import { useState } from 'react'
import './App.css'

function App() {

  const [text, setText] = useState("");
  const [charCount, setCharCount] = useState(0);
  const [sentenceCount, setSentenceCount] = useState(0);

  const handleChange = (e) => {
    const inputText = e.target.value;
    setText(inputText);

    //Calculate characters
    const characters = inputText.replace(/\s/g, '');
    setCharCount(characters.length);

    //calculate sentences
    const sentences = inputText.trim().split(/[.!?]+/).filter(Boolean);
    setSentenceCount(sentences.length);
  }

  const handleDelete = () => {
    setText("");
    setCharCount(0);
    setSentenceCount(0);
  }


  return (
    <>
      <div className='bg-violet-600 min-h-screen'>
        <div className='flex  p-5 my-5 min-h-[40vh] rounded-xl bg-white w-3/2'>
          <div className='right mr-3.5'>
            <textarea value={text} onChange={handleChange} rows="10" cols="50" placeholder='Enter text here'></textarea>
          </div>
          <div className='left '>
            <h2 className='font-bold text-lg'> Results </h2>
            <div className='flex flex-col gap-3 border-2 border-black p-3 rounded-lg min-h-[25vh] w-[30vh]'>
              <div> <p> <strong>Characters:</strong>{charCount}</p></div>
              <div> <p> <strong>Sentences:</strong>{sentenceCount}</p></div>
            </div>
          </div>
        </div>
        <div className='btn flex-row gap-3 mx-3 my-auto'>
          <button onClick={handleDelete} className='bg-red-500 text-white px-4 py-2 rounded'>Delete</button>
        </div>

      </div>
    </>
  )
}

export default App
