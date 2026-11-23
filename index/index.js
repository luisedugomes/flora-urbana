function switchAuthTab(tab) {
  const loginPanel = document.getElementById('auth-panel-login');
  const registerPanel = document.getElementById('auth-panel-register');
  const loginBtn = document.getElementById('tab-login-btn');
  const registerBtn = document.getElementById('tab-register-btn');

  // Limpa mensagens de alerta ao alternar abas
  hideAlert(document.getElementById('login-alert'));
  hideAlert(document.getElementById('register-alert'));

  if (tab === 'login') {
    loginPanel.classList.remove('d-none');
    registerPanel.classList.add('d-none');
    loginBtn.classList.add('active');
    registerBtn.classList.remove('active');
  } else {
    registerPanel.classList.remove('d-none');
    loginPanel.classList.add('d-none');
    registerBtn.classList.add('active');
    loginBtn.classList.remove('active');
  }
}

function togglePasswordVisibility(inputId, btnElement) {
  const input = document.getElementById(inputId);
  const icon = btnElement.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'bi bi-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'bi bi-eye';
  }
}

function evaluatePasswordStrength(password) {
  const bar1 = document.getElementById('pwd-bar-1');
  const bar2 = document.getElementById('pwd-bar-2');
  const bar3 = document.getElementById('pwd-bar-3');
  const bar4 = document.getElementById('pwd-bar-4');
  const label = document.getElementById('pwd-strength-label');

  const resetBars = () => {
    [bar1, bar2, bar3, bar4].forEach(bar => {
      if (bar) bar.style.backgroundColor = 'var(--fu-surface-container-highest)';
    });
  };

  resetBars();

  if (!password) {
    if (label) label.textContent = 'Força: insira ao menos 8 dígitos';
    return;
  }

  let strength = 0;
  if (password.length >= 6) strength++;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password) && /[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  if (strength === 1) {
    if (bar1) bar1.style.backgroundColor = '#ba1a1a';
    if (label) label.textContent = 'Força: fraca';
  } else if (strength === 2) {
    if (bar1) bar1.style.backgroundColor = '#e08063';
    if (bar2) bar2.style.backgroundColor = '#e08063';
    if (label) label.textContent = 'Força: razoável';
  } else if (strength === 3) {
    if (bar1) bar1.style.backgroundColor = '#45664e';
    if (bar2) bar2.style.backgroundColor = '#45664e';
    if (bar3) bar3.style.backgroundColor = '#45664e';
    if (label) label.textContent = 'Força: boa';
  } else if (strength >= 4) {
    [bar1, bar2, bar3, bar4].forEach(b => {
      if (b) b.style.backgroundColor = '#1a3826';
    });
    if (label) label.textContent = 'Força: excelente e botânica!';
  }
}

// --- Gerenciamento de Usuários e Autenticação (localStorage) ---
const USERS_STORAGE_KEY = 'flora_urbana_users';
const CURRENT_USER_KEY = 'flora_urbana_current_user';
const REMEMBERED_EMAIL_KEY = 'flora_urbana_remember_email';

// Usuário padrão inicial para permitir testes imediatos
const DEFAULT_USER = {
  name: "Clara Ribeiro",
  email: "clara@floraurbana.com.br",
  phone: "(11) 98765-4321",
  password: "senha123"
};

function getRegisteredUsers() {
  const users = localStorage.getItem(USERS_STORAGE_KEY);
  if (!users) {
    const initialUsers = [DEFAULT_USER];
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(initialUsers));
    return initialUsers;
  }
  try {
    const parsed = JSON.parse(users);
    return Array.isArray(parsed) ? parsed : [DEFAULT_USER];
  } catch (e) {
    return [DEFAULT_USER];
  }
}

function saveRegisteredUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function showAlert(alertEl, message, isSuccess = false) {
  if (!alertEl) return;
  alertEl.textContent = message;
  alertEl.className = isSuccess
    ? 'alert alert-success py-2 px-3 small mb-3 rounded-3'
    : 'alert alert-danger py-2 px-3 small mb-3 rounded-3';
  alertEl.classList.remove('d-none');
}

function hideAlert(alertEl) {
  if (alertEl) {
    alertEl.classList.add('d-none');
  }
}

// Redirecionamento flexível para home.html (suporta raiz e subpastas)
function redirectToHome() {
  const path = window.location.pathname;
  if (path.endsWith('/index/index.html') || path.endsWith('\\index\\index.html')) {
    window.location.href = '../home/home.html';
  } else {
    window.location.href = 'home/home.html';
  }
}

function handleLogin(e) {
  e.preventDefault();
  const alertEl = document.getElementById('login-alert');
  hideAlert(alertEl);

  const emailInput = document.getElementById('login-email');
  const passwordInput = document.getElementById('login-password');
  const rememberCheckbox = document.getElementById('rememberDevice');

  const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
  const password = passwordInput ? passwordInput.value : '';
  const remember = rememberCheckbox ? rememberCheckbox.checked : false;

  if (!email || !password) {
    showAlert(alertEl, 'Por favor, preencha o e-mail e a senha.');
    return;
  }

  const users = getRegisteredUsers();
  const user = users.find(u => u.email.toLowerCase() === email && u.password === password);

  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));

    if (remember) {
      localStorage.setItem(REMEMBERED_EMAIL_KEY, email);
    } else {
      localStorage.removeItem(REMEMBERED_EMAIL_KEY);
    }

    showAlert(alertEl, 'Login realizado com sucesso! Entrando no seu refúgio...', true);
    setTimeout(redirectToHome, 500);
  } else {
    showAlert(alertEl, 'E-mail ou senha incorretos. Verifique suas credenciais ou crie uma conta.');
  }
}

function handleRegister(e) {
  e.preventDefault();
  const alertEl = document.getElementById('register-alert');
  hideAlert(alertEl);

  const nameInput = document.getElementById('reg-name');
  const emailInput = document.getElementById('reg-email');
  const phoneInput = document.getElementById('reg-phone');
  const passwordInput = document.getElementById('reg-password');
  const termsCheckbox = document.getElementById('reg-terms');

  const name = nameInput ? nameInput.value.trim() : '';
  const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
  const phone = phoneInput ? phoneInput.value.trim() : '';
  const password = passwordInput ? passwordInput.value : '';
  const terms = termsCheckbox ? termsCheckbox.checked : false;

  if (!name || !email || !password) {
    showAlert(alertEl, 'Por favor, preencha todos os campos obrigatórios.');
    return;
  }

  if (!terms) {
    showAlert(alertEl, 'Você precisa concordar com os Termos de Uso e a Política de Cuidados.');
    return;
  }

  if (password.length < 8) {
    showAlert(alertEl, 'A senha deve conter no mínimo 8 caracteres.');
    return;
  }

  const users = getRegisteredUsers();
  const existingUser = users.find(u => u.email.toLowerCase() === email);

  if (existingUser) {
    showAlert(alertEl, 'Este e-mail já está cadastrado. Faça login na aba Login.');
    return;
  }

  const newUser = {
    name,
    email,
    phone,
    password,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveRegisteredUsers(users);

  // Define como usuário atual autenticado
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));

  showAlert(alertEl, 'Conta criada com sucesso! Redirecionando para a loja...', true);
  setTimeout(redirectToHome, 500);
}

// Inicialização dos eventos e dados
function initAuth() {
  getRegisteredUsers();

  // Preenche e-mail se foi lembrado anteriormente
  const rememberedEmail = localStorage.getItem(REMEMBERED_EMAIL_KEY);
  if (rememberedEmail) {
    const emailInput = document.getElementById('login-email');
    if (emailInput) {
      emailInput.value = rememberedEmail;
    }
  }

  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAuth);
} else {
  initAuth();
}
