function switchAuthTab(tab) {
      const loginPanel = document.getElementById('auth-panel-login');
      const registerPanel = document.getElementById('auth-panel-register');
      const loginBtn = document.getElementById('tab-login-btn');
      const registerBtn = document.getElementById('tab-register-btn');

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
          bar.style.backgroundColor = 'var(--fu-surface-container-highest)';
        });
      };

      resetBars();

      if (!password) {
        label.textContent = 'Força: insira ao menos 8 dígitos';
        return;
      }

      let strength = 0;
      if (password.length >= 6) strength++;
      if (password.length >= 8) strength++;
      if (/[A-Z]/.test(password) && /[0-9]/.test(password)) strength++;
      if (/[^A-Za-z0-9]/.test(password)) strength++;

      if (strength === 1) {
        bar1.style.backgroundColor = '#ba1a1a';
        label.textContent = 'Força: fraca';
      } else if (strength === 2) {
        bar1.style.backgroundColor = '#e08063';
        bar2.style.backgroundColor = '#e08063';
        label.textContent = 'Força: razoável';
      } else if (strength === 3) {
        bar1.style.backgroundColor = '#45664e';
        bar2.style.backgroundColor = '#45664e';
        bar3.style.backgroundColor = '#45664e';
        label.textContent = 'Força: boa';
      } else if (strength >= 4) {
        [bar1, bar2, bar3, bar4].forEach(b => {
          b.style.backgroundColor = '#1a3826';
        });
        label.textContent = 'Força: excelente e botânica!';
      }
    }
