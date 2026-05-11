function validate(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    const age = document.getElementById('age').value;
    const msgBox = document.getElementById('message');
    let message = '';
    if (email=== '') {
        message = 'please enter an email.';
        msgBox.style.color = 'red';
    
     } else if ( pass=== '') {
        message = 'password must be at least 8 charactors.';
        msgBox.style.color = 'red';
    } if (age === '') {
        message = 'age must be between 5 and 111.';
        msgBox.style.color = 'red';
    }
     else {
        message = 'submit successful!'
        msgBox.style.color = 'green';
    }
    msgBox.innerText = message;

    
}