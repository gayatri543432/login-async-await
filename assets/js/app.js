const cl = console.log;

const loginForm = document.getElementById('loginForm');
const email = document.getElementById('email');
const password = document.getElementById('password');

function snackbar(msg, i) {
    Swal.fire({
        title: msg,
        icon: i,
        timer: 3000
    });
}

function redirectToDashboard() {
    cl('Redirect To Dashboard!!!');
}

function login(email, password) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (email === 'jhon@gmail.com' && password === 'zaq1ZAQ!') {

                let res = {
                    msg: 'Login Successfully!!!',
                    token: 'JWT GFD6788 vggjg',
                    userRole: 'ADMIN'
                };

                resolve(res);

            } else {
                reject('Invalid email or password');
            }

        }, 900);

    });
}

// Async Await
async function onLoginHandler(eve) {
    eve.preventDefault();

    let emailValue = email.value;
    let passwordValue = password.value;

    try {
        let res = await login(emailValue, passwordValue);

        cl(res);
        snackbar(res.msg, 'success');
        loginForm.reset();
        redirectToDashboard();

    } catch (err) {

        snackbar(err, 'error');
        loginForm.reset();

    }
}

loginForm.addEventListener('submit', onLoginHandler);