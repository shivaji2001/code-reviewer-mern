import { useEffect, useState } from 'react';
import axios from 'axios';
import "prismjs/themes/prism-tomorrow.css";
import prism from 'prismjs';
import Editor from 'react-simple-code-editor';
import Markdown from 'react-markdown';
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [loading,setLoading]=useState(false)
  const [code, setCode]=useState(`Paste your code here`)
  const [review,setReview]=useState('')
  useEffect(()=>{
    prism.highlightAll()
  })
  const reviewCode=async ()=>{ 
    setLoading(true) 
    console.log('Button clicked', import.meta.env.VITE_BACKEND_URL)
    const response=await axios.post(`${import.meta.env.VITE_BACKEND_URL}/ai/get-review`,{code})
    setLoading(false) 
    setReview(response.data)

  }

  return (
    <>
      <main>
        <div className='left'>
          <div className='code'>
            <Editor
               value={code}
               onValueChange={code=>setCode(code)}
               highlight={code=>prism.highlight(code,prism.languages.javascript,"javascript")}
               padding={10}
               style={{
                fontFamily:'"Fira code","Fira mono",monospace',
                fontSize:12,
                
                border:'1px solid #ddd',
                borderRadius:'5px',
                height:'100%',
                width:'100%'
               }}
               >
              
            </Editor>
          </div>
          <div className='review' onClick={reviewCode}>Review</div>
         
        </div>
        <div className='right'>
           {loading && <h4 style={{color:'white'}}>Loading...</h4>}
           {!loading &&  <Markdown rehypePlugins={[ rehypeHighlight ]}>

               
               {review}
           </Markdown>}
          
              
        </div>
      </main>
    </>
  )
}

export default App
