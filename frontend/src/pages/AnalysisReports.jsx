
function AnalysisReports() {
    return (
        <div>
            <section className="page-heading">
                <div>
                    <div className="eyebrow">CODE INSIGHTS</div>
                    <h1>Analysis Reports</h1>
                    <p>Review code quality and project analysis.</p>
                </div>
            </section>

            <section className="overview-grid">
                <article className="metric-card">
                    <div className="metric-caption">FILES ANALYZED</div>
                    <div className="metric-value">0</div>
                    <div className="metric-note">No analysis yet</div>
                </article>

                <article className="metric-card">
                    <div className="metric-caption">POTENTIAL BUGS</div>
                    <div className="metric-value">0</div>
                    <div className="metric-note">No issues detected</div>
                </article>

                <article className="metric-card">
                    <div className="metric-caption">CODE QUALITY</div>
                    <div className="metric-value">--</div>
                    <div className="metric-note">Awaiting analysis</div>
                </article>
            </section>

            <section className="projects-panel" style={{ marginTop: '24px', padding: '24px' }}>
                <h2>Analysis history</h2>
                <p>No reports are available yet. Upload a codebase to get started.</p>
            </section>
        </div>
    )
}

export default AnalysisReports
