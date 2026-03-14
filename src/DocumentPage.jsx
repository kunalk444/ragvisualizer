import { pdfjs } from "react-pdf"
import { Document, Page } from "react-pdf"
import "react-pdf/dist/Page/TextLayer.css"
import "react-pdf/dist/Page/AnnotationLayer.css"

pdfjs.GlobalWorkerOptions.workerSrc =
  `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`
export default function DocumentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-sky-50 text-gray-800 flex flex-col">

      <nav className="w-full px-6 sm:px-10 py-5 flex justify-between items-center">
        <h1 className="text-xl font-semibold tracking-tight">RAG Visualizer</h1>
      </nav>

      <main className="flex flex-col items-center px-6 sm:px-10 pb-16">

        <div className="max-w-4xl text-center mt-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Explore the Document
          </h1>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Read through the document below. Then choose one of the questions to
            see how an AI system retrieves relevant information from the text.
          </p>
        </div>


        <div className="mt-10 w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6">
          <div className="rounded-xl overflow-hidden border">

            <div className="h-[600px] overflow-y-scroll flex justify-center bg-gray-50">

              <Document file="/src/northernlights.pdf">
                <Page pageNumber={1} />
              </Document>

            </div>

          </div>
        </div>


        <div className="mt-14 w-full max-w-5xl">

          <h2 className="text-2xl font-semibold text-center mb-8">
            Choose a Question
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            <div className="p-6 rounded-xl bg-white shadow hover:shadow-lg transition cursor-pointer hover:-translate-y-1">
              <p className="font-medium">Question 1</p>
            </div>

            <div className="p-6 rounded-xl bg-white shadow hover:shadow-lg transition cursor-pointer hover:-translate-y-1">
              <p className="font-medium">Question 2</p>
            </div>

            <div className="p-6 rounded-xl bg-white shadow hover:shadow-lg transition cursor-pointer hover:-translate-y-1">
              <p className="font-medium">Question 3</p>
            </div>

            <div className="p-6 rounded-xl bg-white shadow hover:shadow-lg transition cursor-pointer hover:-translate-y-1">
              <p className="font-medium">Question 4</p>
            </div>

            <div className="p-6 rounded-xl bg-white shadow hover:shadow-lg transition cursor-pointer hover:-translate-y-1">
              <p className="font-medium">Question 5</p>
            </div>

            <div className="p-6 rounded-xl bg-white shadow hover:shadow-lg transition cursor-pointer hover:-translate-y-1">
              <p className="font-medium">Question 6</p>
            </div>

          </div>

        </div>

      </main>

      <footer className="py-8 text-center text-sm text-gray-400">
        Interactive Retrieval Augmented Generation Demo
      </footer>

    </div>
  )
}