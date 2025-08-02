import { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import styles from '@/styles/Home.module.css'

const PoemEditor = () => {
  const [poem, setPoem] = useState('')
  const [highlights, setHighlights] = useState([])
  const [savedPoems, setSavedPoems] = useState([])
  const editorRef = useRef(null)

  useEffect(() => {
    fetchPoems()
  }, [])

  const fetchPoems = async () => {
    try {
      const res = await axios.get('/api/poems')
      setSavedPoems(res.data || [])
    } catch (error) {
      console.error('Failed to fetch highlights:', error)
    }
  }

  const handleHighlight = () => {
    const selection = window.getSelection()
    const selectedText = selection.toString()

    if (!selectedText.trim()) return

    const range = selection.getRangeAt(0)
    const span = document.createElement('mark')
    span.textContent = selectedText
    range.deleteContents()
    range.insertNode(span)

    if (!highlights.includes(selectedText)) {
      setHighlights((prev) => [...prev, selectedText])
    }

    selection.removeAllRanges()
  }

  const savePoemToDB = async () => {
    if (highlights.length === 0) {
      alert('Please highlight some text before saving.')
      return
    }

    try {
      await axios.post('/api/poems', { highlights }) 
      fetchPoems()
      alert('Highlights saved to MongoDB!')
    } catch (error) {
      console.error('Failed to save highlights:', error)
    }
  }

  return (
    <div className={styles.editorContainer}>
      <h2>Poem Highlighter</h2>

      <div
        ref={editorRef}
        className={styles.editor}
        contentEditable
        suppressContentEditableWarning={true}
        onInput={(e) => setPoem(e.currentTarget.innerHTML)}
      >
        {poem || 'Paste or type your poem here...'}
      </div>

      <button className={styles.highlightBtn} onClick={handleHighlight}>
        Highlight Selection
      </button>
      <button className={styles.highlightBtn} onClick={savePoemToDB}>
        Save Highlights to MongoDB
      </button>

      <h3>Preview</h3>
      <div
        className={styles.preview}
        dangerouslySetInnerHTML={{ __html: poem }}
      />

      <div className={styles.savedHighlightsContainer}>
        <h4>Saved Highlights from DB</h4>
        {savedPoems?.length > 0 ? (
          <ul className={styles.highlightList}>
            {savedPoems.map((p) => (
              <li key={p._id}>
                {p.highlights.map((h, index) => (
                  <div key={index}>{h}</div>
                ))}
              </li>
            ))}
          </ul>
        ) : (
          <p>No saved highlights</p>
        )}
      </div>
    </div>
  )
}

export default PoemEditor
