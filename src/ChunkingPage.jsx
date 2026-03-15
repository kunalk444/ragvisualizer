import { useState, useEffect, useRef } from "react"
import { useSearchParams } from "react-router-dom"
import { questions, pdfdata } from "./pdfData"

export default function ChunkingPage() {
  const [searchParams] = useSearchParams()
  const qsId = searchParams.get("qsId")
  const question = qsId && questions[qsId] ? questions[qsId] : null

  const [converted, setConverted] = useState(new Set())
  const [current, setCurrent] = useState(null)
  const [showEmbeddings, setShowEmbeddings] = useState(false)

  const intervalRef = useRef(null)

  function startEmbeddingAnimation() {
    setShowEmbeddings(true)
    setConverted(new Set())
    setCurrent(null)

    let i = 0

    intervalRef.current = setInterval(() => {
      if (i >= pdfdata.chunks.length) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
        setCurrent(null)
        return
      }

      setCurrent(i)

      setTimeout(() => {
        setConverted(prev => {
          const next = new Set(prev)
          next.add(i)
          return next
        })
        setCurrent(curr => (curr === i ? null : curr))
      }, 450)

      i++
    }, 650)
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  function truncate(text) {
    return text.length > 120 ? text.slice(0, 120) + "..." : text
  }

  if (!question) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-sky-50 px-6 py-16 flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-8">RAG Visualizer</h1>
        <p className="text-xl text-red-600">Invalid or missing question ID</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-sky-50 px-5 sm:px-8 md:px-12 py-12 md:py-16 flex flex-col items-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-10 text-gray-800">
        RAG Visualizer
      </h1>

      <div className="max-w-4xl w-full text-center mb-12">
        <p className="text-gray-500 text-sm uppercase tracking-wide mb-3">
          Selected Question
        </p>
        <p className="text-xl md:text-2xl font-medium text-gray-800 leading-relaxed px-4">
          {question.text}
        </p>
      </div>

      <div className="max-w-4xl w-full text-center mb-14">
        {!showEmbeddings ? (
          <p className="text-gray-700 leading-relaxed text-base md:text-lg px-4">
            Before an AI system can search a document, it first divides the
            document into smaller sections called <span className="font-semibold text-sky-600">chunks</span>.
            <br /><br />
            Chunks help the system focus on specific parts of the text instead of
            processing the entire document at once. Each chunk represents a small
            piece of meaning from the document that can later be compared with
            a user's question.
          </p>
        ) : (
          <p className="text-gray-700 leading-relaxed text-base md:text-lg px-4">
            Each chunk is transformed into a <span className="font-semibold text-sky-600">vector embedding</span> —
            a list of numbers that represents the meaning of the text.
            <br /><br />
            When a user asks a question, the system compares the question's
            embedding with these chunk embeddings to find the most relevant
            information.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl w-full">
        {pdfdata.chunks.map((chunk, index) => {
          const isConverted = converted.has(index)
          const isConverting = current === index
          const hasEmbedding = isConverted && pdfdata.embeddings?.[index]

          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 transition-all duration-400 hover:shadow-xl hover:-translate-y-1 min-h-[180px] flex flex-col"
            >
              <p className="text-sm text-gray-400 font-medium mb-2">
                Chunk {index + 1}
              </p>

              {!isConverted && !isConverting && (
                <p className="text-sm text-gray-700 leading-relaxed flex-grow">
                  {truncate(chunk)}
                </p>
              )}

              {isConverting && (
                <div className="flex-grow flex items-center justify-center">
                  <p className="text-sm text-purple-600 font-medium animate-pulse">
                    Generating embedding...
                  </p>
                </div>
              )}

              {isConverted && (
                <div className="text-xs font-mono text-sky-700 leading-relaxed break-all flex-grow">
                  {hasEmbedding ? (
                    <>
                      {pdfdata.embeddings[index]
                        .slice(0, 10)
                        .map((num, i) => (
                          <span key={i} className="mr-2.5">
                            {Number(num).toFixed(2)}
                          </span>
                        ))}
                      <span className="text-gray-400 ml-1">…</span>
                    </>
                  ) : (
                    <span className="text-amber-600 italic">
                      — embedding data missing —
                    </span>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {!showEmbeddings && (
        <button
          onClick={startEmbeddingAnimation}
          className="mt-16 px-10 py-4 rounded-2xl bg-sky-500 text-white font-semibold text-lg shadow-lg hover:bg-sky-600 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
        >
          Convert Chunks → Vector Embeddings
        </button>
      )}
    </div>
  )
}