
import { useState } from 'react'

function Settings({ userName = 'Developer', onSaveProfile }) {
    const [name, setName] = useState(userName)
    const [email, setEmail] = useState('')
    const [theme, setTheme] = useState('Light')
    const [notifications, setNotifications] = useState(true)
    const [notice, setNotice] = useState('')

    function handleSave(event) {
        event.preventDefault()

        if (!name.trim()) {
            setNotice('Please enter your name.')
            return
        }

        onSaveProfile(name)
        setNotice('Your profile name has been saved successfully.')
    }

    return (
        <div>
            <section className="page-heading">
                <div>
                    <div className="eyebrow">WORKSPACE PREFERENCES</div>
                    <h1>Settings</h1>
                    <p>Manage your profile and workspace preferences.</p>
                </div>
            </section>

            {notice && (
                <div className="notice">
                    {notice}
                    <button
                        type="button"
                        onClick={() => setNotice('')}
                    >
                        ×
                    </button>
                </div>
            )}

            <form
                className="projects-panel"
                style={{ padding: '28px', maxWidth: '750px' }}
                onSubmit={handleSave}
            >
                <h2>Profile information</h2>
                <p>Update your basic account details.</p>

                <label style={{ display: 'block', marginTop: '24px' }}>
                    Display name
                    <input
                        style={{
                            display: 'block',
                            width: '100%',
                            marginTop: '8px',
                            padding: '12px'
                        }}
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        required
                    />
                </label>

                <label style={{ display: 'block', marginTop: '20px' }}>
                    Email address
                    <input
                        type="email"
                        style={{
                            display: 'block',
                            width: '100%',
                            marginTop: '8px',
                            padding: '12px'
                        }}
                        placeholder="Enter your email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                    />
                </label>

                <hr
                    style={{
                        margin: '28px 0',
                        border: 'none',
                        borderTop: '1px solid #e5e7eb'
                    }}
                />

                <h2>Workspace preferences</h2>

                <label style={{ display: 'block', marginTop: '20px' }}>
                    Theme
                    <select
                        style={{
                            display: 'block',
                            marginTop: '8px',
                            padding: '12px',
                            width: '100%'
                        }}
                        value={theme}
                        onChange={(event) => setTheme(event.target.value)}
                    >
                        <option value="Light">Light</option>
                        <option value="Dark">Dark</option>
                    </select>
                </label>

                <label
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginTop: '24px'
                    }}
                >
                    <input
                        type="checkbox"
                        checked={notifications}
                        onChange={(event) =>
                            setNotifications(event.target.checked)
                        }
                    />
                    Enable notifications
                </label>

                <button
                    type="submit"
                    className="primary-button"
                    style={{ marginTop: '28px' }}
                >
                    Save Settings
                </button>
            </form>
        </div>
    )
}

export default Settings
