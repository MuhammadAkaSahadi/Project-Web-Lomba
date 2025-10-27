export const INITIAL_LOGIN_FORM = { // Default value untuk form login, kosong
    email: '',
    password: '',
};

export const INITIAL_STATE_LOGIN_FORM = {
    status: 'idle',
    errors: {
        email: [],
        password: [],
        _form: [],
    }
}