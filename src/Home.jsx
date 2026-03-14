import { useState } from "react";
import DocumentPage from "./DocumentPage";
import { Navigate, useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-sky-50 flex flex-col text-gray-800">

            <nav className="w-full px-6 sm:px-10 py-5 flex justify-between items-center">
                <h1 className="text-xl font-semibold tracking-tight">RAG Visualizer</h1>
            </nav>

            <main className="flex flex-1 items-center justify-center px-6">
                <div className="max-w-4xl text-center">

                    <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-sky-100 text-sky-700 text-sm font-medium">
                        Interactive AI Learning
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
                        Watch How AI
                        <span className="text-sky-500"> Finds Answers</span>
                    </h1>

                    <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                        This interactive visualizer shows how Retrieval Augmented Generation
                        works step by step. Explore a document, see how text becomes
                        embeddings, watch similarity calculations happen, and discover how
                        AI retrieves the most relevant information before answering.
                    </p>

                    <div className="mt-10 flex justify-center">
                        <button className="group relative px-8 py-4 text-lg font-semibold rounded-xl bg-sky-500 text-white shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
                            onClick={() => {
                                navigate("/pdfpage");
                            }}
                        >
                            <span className="relative z-10">Start Exploring</span>
                            <span className="absolute inset-0 rounded-xl bg-sky-400 opacity-0 group-hover:opacity-100 blur-md transition"></span>
                        </button>
                    </div>

                    <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">

                        <div className="p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition">
                            <h3 className="font-semibold text-lg mb-2">Explore a Document</h3>
                            <p className="text-gray-600 text-sm">
                                Start with a real document and predefined questions that guide
                                you through the process.
                            </p>
                        </div>

                        <div className="p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition">
                            <h3 className="font-semibold text-lg mb-2">See AI Think</h3>
                            <p className="text-gray-600 text-sm">
                                Watch embeddings, similarity scores, and chunk retrieval happen
                                visually step by step.
                            </p>
                        </div>

                        <div className="p-6 rounded-xl bg-white shadow-sm hover:shadow-md transition">
                            <h3 className="font-semibold text-lg mb-2">Understand RAG</h3>
                            <p className="text-gray-600 text-sm">
                                Learn how modern AI systems retrieve information before
                                generating answers.
                            </p>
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