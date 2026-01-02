const STORAGE_KEY = 'arg_horror_game_v1';

export const getGameState = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
        return {
            points: 0,
            sanity: 100,
            foundLocations: [],
            name: 'Unknown Student'
        };
    }
    return JSON.parse(saved);
};

export const saveGameState = (state) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const addPoints = (amount, locationId) => {
    const state = getGameState();

    // Check if already found to avoid duplicate points
    if (state.foundLocations.includes(locationId)) {
        return state;
    }

    const newState = {
        ...state,
        points: state.points + amount,
        sanity: Math.max(0, state.sanity - 5), // Lose sanity with every scare
        foundLocations: [...state.foundLocations, locationId]
    };

    saveGameState(newState);
    return newState;
};

export const resetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
};
