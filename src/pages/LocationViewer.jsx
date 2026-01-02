import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import locationsData from '../data/locations.json';
import GlitchText from '../components/GlitchText';
import { addPoints } from '../utils/gameStore';

const LocationViewer = () => {
    const { locationId } = useParams();
    const navigate = useNavigate();
    const [location, setLocation] = useState(null);
    const [phase, setPhase] = useState('scanning'); // scanning, playing, done
    const videoRef = useRef(null);

    useEffect(() => {
        // Simulate lookup
        const found = locationsData.find(loc => loc.id === locationId);
        if (found) {
            setLocation(found);
            // Simulate "Connecting..." delay
            setTimeout(() => setPhase('playing'), 2000);
        } else {
            setPhase('error');
        }
    }, [locationId]);

    const handleVideoEnd = () => {
        if (location) {
            addPoints(location.sanityCost || 10, location.id);
        }
        setPhase('done');
    };

    if (phase === 'error') {
        return (
            <div className="page-container" style={{ textAlign: 'center', color: 'red', marginTop: '30vh' }}>
                <GlitchText text="LOCATION NOT FOUND" />
                <br />
                <button onClick={() => navigate('/')}>RETURN</button>
            </div>
        );
    }

    if (phase === 'scanning') {
        return (
            <div className="scanning-ui" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
                <div className="loader"></div>
                <h2>CONNECTING TO FEED...</h2>
                <p className="tiny-text">System Override in Progress</p>
            </div>
        );
    }

    return (
        <div className="location-viewer" style={{ width: '100vw', height: '100vh', background: 'black', position: 'relative' }}>
            {phase === 'playing' && location && (
                <video
                    ref={videoRef}
                    src={`/assets/videos/${location.video}`}
                    autoPlay
                    playsInline
                    onEnded={handleVideoEnd}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            )}

            {phase === 'done' && location && (
                <div className="jumpscare-overlay" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', animation: 'fadeIn 0.5s' }}>
                    <h1 style={{ color: 'red', fontSize: '3rem' }}>RUN</h1>
                    <p>Clue Found: {location.clue}</p>
                    <div style={{ border: '1px solid red', padding: '1rem', marginTop: '1rem' }}>
                        POINTS +{location.sanityCost}
                    </div>
                    <button style={{ marginTop: '20px' }} onClick={() => navigate('/')}>
                        ESCAPE
                    </button>
                </div>
            )}
        </div>
    );
};

export default LocationViewer;
