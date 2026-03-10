
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

createParticles();


const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');
const loginBtn = document.getElementById('loginBtn');
const emailGroup = document.getElementById('emailGroup');
const passwordGroup = document.getElementById('passwordGroup');
const successAnimation = document.getElementById('successAnimation');


togglePassword.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    this.textContent = type === 'password' ? '👁️' : '🙈';
});


function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


function isValidPassword(password) {
    return password.length >= 6;
}


emailInput.addEventListener('blur', function() {
    if (this.value && !isValidEmail(this.value)) {
        emailGroup.classList.add('error');
    } else {
        emailGroup.classList.remove('error');
    }
});

emailInput.addEventListener('input', function() {
    if (this.value && isValidEmail(this.value)) {
        emailGroup.classList.remove('error');
    }
});

passwordInput.addEventListener('blur', function() {
    if (this.value && !isValidPassword(this.value)) {
        passwordGroup.classList.add('error');
    } else {
        passwordGroup.classList.remove('error');
    }
});

passwordInput.addEventListener('input', function() {
    if (this.value && isValidPassword(this.value)) {
        passwordGroup.classList.remove('error');
    }
});


form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    let isValid = true;
    
    if (!emailInput.value || !isValidEmail(emailInput.value)) {
        emailGroup.classList.add('error');
        isValid = false;
    } else {
        emailGroup.classList.remove('error');
    }
    
    if (!passwordInput.value || !isValidPassword(passwordInput.value)) {
        passwordGroup.classList.add('error');
        isValid = false;
    } else {
        passwordGroup.classList.remove('error');
    }
    
    if (!isValid) return;
    
    loginBtn.classList.add('loading');
    loginBtn.textContent = '';
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    loginBtn.classList.remove('loading');
    loginBtn.classList.add('success');
    loginBtn.textContent = '✓ Acceso concedido';
    
    setTimeout(() => {
        successAnimation.classList.add('show');
        
        setTimeout(() => {
            console.log('Login exitoso:', {
                email: emailInput.value,
                remember: document.getElementById('remember').checked
            });
            
            setTimeout(() => {
                successAnimation.classList.remove('show');
                loginBtn.classList.remove('success');
                loginBtn.textContent = 'Iniciar Sesión';
                form.reset();
            }, 2000);
        }, 1500);
    }, 500);
});


document.addEventListener('mousemove', (e) => {
    const card = document.querySelector('.login-card');
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});


document.addEventListener('mouseleave', () => {
    const card = document.querySelector('.login-card');
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
});