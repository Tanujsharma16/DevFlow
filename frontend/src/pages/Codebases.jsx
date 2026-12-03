
import { useRef, useState } from 'react'

function Codebases() {
    const fileInput = useRef(null)
    const [selectedFile, setSelectedFile] = useState(null)
    const [codebases, setCodebases] = useState([])
    const [notice, setNotice] = useState('')

    function handleFileChange(event) {
        const file = event.target.files?.[0]

        if (!file) return

        if (!file.name.toLowerCase().endsWith('.zip')) {
            setNotice('Please select a valid ZIP file.')
            event.target.value = ''
            return
        }

        setSelectedFile(file)
        setNotice(`${file.name} selected successfully.`)
        event.target.value = ''
    }

    function handleUpload() {
        if (!selectedFile) {
            setNotice('Please select a ZIP file first.')
            return
        }

        const newCodebase = {
            id: Date.now(),
            name: selectedFile.name,
            size: (selectedFile.size / (1024 * 1024)).toFixed(2),
            status: 'Selected - backend upload pending',
        }

        setCodebases((current) => [newCodebase, ...current])
        setNotice('Codebase added to the local preview list.')
        setSelectedFile(null)
    }

    return (
        <div>
            <section className="page-heading">
                <div>
                    <div className="eyebrow">SOURCE CODE MANAGEMENT</div>
                    <h1>Codebases</h1>
                    <p>Upload and manage your project source code.</p>
                </div>
            </section>

            {notice && (
                <div className="notice">
                    <span>{notice}</span>
                    <button onClick={() => setNotice('')}>×</button>
                </div>
            )}

            <section className="projects-panel" style={{ padding: '28px' }}>
                <div style={{ textAlign: 'center', padding: '25px 10px' }}>
                    <div style={{ fontSize: '42px', marginBottom: '12px' }}>⇧</div>

                    <h2>Upload your codebase</h2>

                    <p>
                        Select a ZIP file containing your project source code.
                    </p>

                    <input
                        ref={fileInput}
                        type="file"
                        accept=".zip"
                        hidden
                        onChange={handleFileChange}
                    />

                    <button
                        className="primary-button"
                        style={{ marginTop: '20px' }}
                        onClick={() => fileInput.current?.click()}
                    >
                        Choose ZIP File
                    </button>

                    {selectedFile && (
                        <div style={{ marginTop: '20px' }}>
                            <p>
                                <strong>Selected:</strong> {selectedFile.name}
                            </p>

                            <button
                                className="primary-button"
                                onClick={handleUpload}
                            >
                                Add to Preview
                            </button>
                        </div>
                    )}

                    <p className="modal-footnote" style={{ marginTop: '18px' }}>
                        ZIP files only. Actual server upload integration is pending.
                    </p>
                </div>
            </section>

            <section className="projects-panel" style={{ marginTop: '24px' }}>
                <div className="panel-heading">
                    <div>
                        <h2>Your Codebases</h2>
                        <p>{codebases.length} codebases in this session</p>
                    </div>
                </div>

                <div className="project-list">
                    {codebases.length === 0 ? (
                        <div className="empty-state">
                            <strong>No codebases uploaded</strong>
                            <p>Select a ZIP file to get started.</p>
                        </div>
                    ) : (
                        codebases.map((item) => (
                            <article className="project-row" key={item.id}>
                                <div className="project-symbol blue">⌘</div>

                                <div className="project-info">
                                    <strong>{item.name}</strong>
                                    <span>{item.size} MB</span>
                                </div>

                                <div className="project-updated">
                                    {item.status}
                                </div>
                            </article>
                        ))
                    )}
                </div>
            </section>
        </div>
    )
}

export default Codebases
