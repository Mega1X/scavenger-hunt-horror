import { useNavigate } from 'react-router-dom';
import GlitchText from '../components/GlitchText';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="page-container home-page" style={{ textAlign: 'center', marginTop: '20vh' }}>
            <h1><GlitchText text="SCAVENGER HUNT" interval={5000} /></h1>
            <p style={{ maxWidth: '600px', margin: '2rem auto', lineHeight: '1.6' }}>
                Welcome to the game. Nothing is as it seems.
                Scan the codes. Survive the night.
            </p>

            <button onClick={() => alert('Starting soon...')}>
                ENTER IF YOU DARE
            </button>
            <br /><br />
            <button onClick={() => navigate('/dashboard')} style={{ fontSize: '0.8rem', opacity: 0.7 }}>
                CHECK STATUS
            </button>

            <div style={{ marginTop: '50px', opacity: 0.5, fontSize: '0.8rem' }}>
                v0.1.0 - ALPHA PROTOCOL
            </div>
        </div>
    );
};

export default Home;
