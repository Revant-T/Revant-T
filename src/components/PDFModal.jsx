import React, { useEffect, useRef, useState } from 'react'
import { X, ChevronLeft, ChevronRight, Loader } from 'lucide-react'
import * as pdfjsLib from 'pdfjs-dist'

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`

export default function PDFModal({ file, title, onClose }) {
  const canvasRef = useRef(null)
  const [pdfDoc, setPdfDoc]     = useState(null)
  const [pageNum, setPageNum]   = useState(1)
  const [totalPages, setTotal]  = useState(0)
  const [loading, setLoading]   = useState(true)

  // Load PDF when file changes
  useEffect(() => {
    if (!file) return
    setLoading(true)
    setPageNum(1)
    pdfjsLib.getDocument(file).promise.then((doc) => {
      setPdfDoc(doc)
      setTotal(doc.numPages)
      setLoading(false)
    })
  }, [file])

  // Render page on canvas
  useEffect(() => {
    if (!pdfDoc || !canvasRef.current) return
    pdfDoc.getPage(pageNum).then((page) => {
      const viewport = page.getViewport({ scale: 1.8 })
      const canvas   = canvasRef.current
      canvas.height  = viewport.height
      canvas.width   = viewport.width
      page.render({ canvasContext: canvas.getContext('2d'), viewport })
    })
  }, [pdfDoc, pageNum])

  if (!file) return null

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] glass rounded-2xl border border-sky-500/20 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-slate-700/50 shrink-0">
          <span className="text-white font-semibold text-sm truncate pr-4">{title}</span>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors shrink-0">
            <X size={20} />
          </button>
        </div>

        {/* Canvas area */}
        <div className="flex-1 overflow-auto flex items-start justify-center bg-slate-950 p-4">
          {loading ? (
            <div className="flex items-center justify-center h-64 w-full">
              <Loader size={32} className="text-sky-400 animate-spin" />
            </div>
          ) : (
            <canvas
              ref={canvasRef}
              className="rounded shadow-lg max-w-full"
              style={{ userSelect: 'none' }}
            />
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 px-5 py-3 border-t border-slate-700/50 shrink-0">
            <button
              onClick={() => setPageNum((p) => Math.max(1, p - 1))}
              disabled={pageNum === 1}
              className="text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="text-slate-400 text-sm">
              Page <span className="text-white font-semibold">{pageNum}</span> of {totalPages}
            </span>
            <button
              onClick={() => setPageNum((p) => Math.min(totalPages, p + 1))}
              disabled={pageNum === totalPages}
              className="text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}