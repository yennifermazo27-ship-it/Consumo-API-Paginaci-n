const state = {
    products: [],
    page: 0,
    limit: 10,
    total: 0
};

export function getState(key) {
    return state[key];
}

export function setState(key, value) {
    state[key] = value;
}