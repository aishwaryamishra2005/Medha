import React, { useState, useEffect } from 'react'
import { GoogleGenAI } from '@google/genai'

import './index.css'



const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
})

const App = () => {
  const [question, setQuestion] = useState("")
  const [askedQues, setaskedQues] = useState("")
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("Question")
    return saved ? JSON.parse(saved) : []
  })
  const [answer, setAnswer] = useState([])
  const [clicked, setClicked] = useState(false)

  useEffect(() => {
    localStorage.setItem("Question", JSON.stringify(history))
  }, [history])

  const askQuestion = async () => {
    if (!question.trim() || clicked) return

    const userQuestion = question
    setQuestion("")

    setaskedQues(userQuestion)
    setClicked(true)
    setAnswer([])

    setHistory(prev => [...prev, userQuestion])

    try {
      let response = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: userQuestion
      })
      // setaskedQues(question)

      const dataString = response.output_text

      const formattedData = dataString.split("\n").filter(line => line.trim() !== "")

      setAnswer(formattedData)

    }
    catch (error) {
      console.log(error)
      setAnswer(["Something went wrong. Please try again."])
    } finally {
      setClicked(false)
    }
  }
  return (

    <div className="grid grid-cols-5 h-screen text-center  md:p-5  rounded-2xl p-5">

      <div class="hidden md:block md:col-span-1 bg-zinc-800 border border-zinc-400 rounded-4xl ">
        < h2 className="text-white text-xl m-2 font-bold ">
          Medha
        </h2>
        <h3 className="text-zinc-300 p-3 text-sm ">
          History
        </h3>

        {history.length === 0 && (
          <div className="text-zinc-600 p-5 text-xs">
            No history yet
          </div>
        )}
        {history && <div>
          {[...history].reverse().map((ques, index) => (
            <div
              key={index}
              className="text-white overflow-y-auto text-left text-sm p-3 mb-2  bg-zinc-700"
            >
              {ques}
            </div>
          ))}
        </div>
        }


      </div>
      <div class="col-span-5 md:col-span-4 ">
        <div className="p-6 text-left text-zinc-200 overflow-y-auto h-170">
          {!askedQues && (
            <div className="h-full flex items-center justify-center text-2xl text-zinc-400">
              What can I help you with today?
            </div>
          )}

          {askedQues && (
            <>

              <div className="max-w-[80%] border border-white px-5 py-4 rounded-2xl rounded-tr-sm shadow-lg bg-zinc-700 ">

                {askedQues}
              </div>

              <div className="max-w-[80%]  px-5 py-4 rounded-2xl rounded-tl-sm shadow-lg">

                {clicked ? (

                  <p className="animate-pulse">
                    Loading...
                  </p>

                ) : (

                  answer.map((line, index) => {

                    if (line.trim().startsWith("*") && line.trim().endsWith("*")) {
                      return (
                        <h2 key={index} className="font-bold text-xl mb-3 mt-5">
                          {line.replace(/\*/g, "")}
                        </h2>
                      )
                    }


                    return (
                      <p key={index} className="mb-3 leading-7">
                        {line}
                      </p>
                    )

                  })

                )
                }

              </div>

            </>
          )}

        </div>


        <div className="bg-zinc-800 text-white w-full md:w-1/2 border-zinc-400 p-4 pr-4 rounded-4xl h-15 border flex m-auto">
          <input type="text" class="outline-none h-full w-full " placeholder='Ask me anything...'
            value={question}
            onChange={(event) => {
              setQuestion(event.target.value)

            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {

                askQuestion()
              }
            }} />


          <button onClick={askQuestion} class="active:bg-zinc-400 transition-colors duration-150 rounded-4xl px-4 "
          > Ask</button>
        </div>
      </div>
    </div >

  )

}
export default App