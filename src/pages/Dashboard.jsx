import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getGameState, resetGame } from '../utils/gameStore';
import GlitchText from '../components/GlitchText';

const Dashboard = () => {
    const navigate = useNavigate();
    const [state, setState] = useState(getGameState());

    const handleReset = () => {
        if (window.confirm('WIPE MEMORY? (Reset Progress)')) {
            resetGame();
            setState(getGameState());
        }
    };

    return (
        <div className="page-container dashboard" style={{ padding: '2rem' }}>
            <h2><GlitchText text={`SUBJECT: ${state.name}`} /></h2>

            <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ border: '1px solid var(--color-primary)', padding: '1rem' }}>
                    <h3 style={{ margin: 0 }}>POINTS</h3>
                    <div style={{ fontSize: '2rem', color: '#fff' }}>{state.points}</div>
                </div>
                <div style={{ border: '1px solid var(--color-accent)', padding: '1rem' }}>
                    <h3 style={{ margin: 0 }}>SANITY</h3>
                    <div style={{ fontSize: '2rem', color: state.sanity < 50 ? 'red' : 'inherit' }}>{state.sanity}%</div>
                </div>
            </div>

            <h3>COLLECTED CLUES</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {state.foundLocations.length === 0 ? (
                    <li style={{ opacity: 0.5 }}>No data found...</li>
                ) : (
                    state.foundLocations.map(locId => (
                        <li key={locId} style={{ background: '#111', padding: '0.5rem', marginBottom: '0.5rem', borderLeft: '3px solid var(--color-accent)' }}>
                            {locId}
                        </li>
                    ))
                )}
            </ul>

            <button onClick={() => navigate('/')} style={{ marginRight: '1rem' }}>BACK</button>
            <button onClick={handleReset} style={{ borderColor: 'red', color: 'red' }}>RESET</button>
        </div>
    );
};

export default Dashboard;
