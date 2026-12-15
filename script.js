document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const userNameInput = document.getElementById('userName');
    const passwordInput = document.getElementById('userPassword');
    const nameReqMsg = document.getElementById('nameReqMsg');
    const pwdReqMsg = document.getElementById('pwdReqMsg');
    const togglePwdBtn = document.getElementById('togglePwd');
    const errorMsg = document.getElementById('errorMsg');
    const loginBtn = document.getElementById('loginBtn');
    const spinner = document.getElementById('spinner');
    const btnText = document.getElementById('btnText');

    const welcomeText = document.getElementById('welcomeText');
    const logoutBtn = document.getElementById('logoutBtn');
    const logoutModal = document.getElementById('logoutModal');
    const logoutModalTitle = document.getElementById('logoutModalTitle');
    const logoutStatusText = document.getElementById('logoutStatusText');
    const logoutActions = document.getElementById('logoutActions');
    const confirmLogoutBtn = document.getElementById('confirmLogoutBtn');
    const cancelLogoutBtn = document.getElementById('cancelLogoutBtn');
    const contactForm = document.getElementById('contactForm');
    const sentNote = document.getElementById('sentNote');

    let logoutDotsInterval = null;
    let isLoggingOut = false;

    function clearRequiredErrors() {
        if (userNameInput) userNameInput.classList.remove('input-err');
        if (passwordInput) passwordInput.classList.remove('input-err');
        if (nameReqMsg) nameReqMsg.classList.remove('show');
        if (pwdReqMsg) pwdReqMsg.classList.remove('show');
    }

    if (userNameInput) {
        userNameInput.addEventListener('input', () => {
            if (userNameInput.value.trim()) {
                userNameInput.classList.remove('input-err');
                if (nameReqMsg) nameReqMsg.classList.remove('show');
            }
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener('input', () => {
            if (passwordInput.value.trim()) {
                passwordInput.classList.remove('input-err');
                if (pwdReqMsg) pwdReqMsg.classList.remove('show');
            }
        });
    }

    if (togglePwdBtn && passwordInput) {
        togglePwdBtn.addEventListener('click', () => {
            const hidden = passwordInput.type === 'password';
            passwordInput.type = hidden ? 'text' : 'password';
            togglePwdBtn.textContent = hidden ? 'Hide' : 'Show';
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = userNameInput ? userNameInput.value.trim() : '';
            const password = passwordInput ? passwordInput.value.trim() : '';

            clearRequiredErrors();
            if (errorMsg) errorMsg.style.display = 'none';

            let missingField = false;
            if (!name) {
                if (userNameInput) userNameInput.classList.add('input-err');
                if (nameReqMsg) nameReqMsg.classList.add('show');
                missingField = true;
            }
            if (!password) {
                if (passwordInput) passwordInput.classList.add('input-err');
                if (pwdReqMsg) pwdReqMsg.classList.add('show');
                missingField = true;
            }

            if (missingField) {
                if (!name && userNameInput) userNameInput.focus();
                else if (!password && passwordInput) passwordInput.focus();
                return;
            }

            if (password.toUpperCase() === 'PIT') {
                if (errorMsg) errorMsg.style.display = 'none';
                if (loginBtn) loginBtn.disabled = true;
                if (spinner) spinner.style.display = 'inline-block';
                if (btnText) btnText.textContent = 'Logging in...';

                const target = 'main.html?user=' + encodeURIComponent(name);
                setTimeout(() => {
                    window.location.href = target;
                }, 2000);
            } else {
                if (errorMsg) errorMsg.style.display = 'block';
                passwordInput.value = '';
                passwordInput.focus();
            }
        });
    }

    const params = new URLSearchParams(window.location.search);
    const currentUser = params.get('user');

    if (welcomeText) {
        welcomeText.textContent = currentUser ? `Welcome, ${currentUser}!` : 'Welcome!';
    }

    if (currentUser) {
        document.querySelectorAll('a[href$=".html"]').forEach((link) => {
            const baseHref = link.getAttribute('href').split('?')[0];
            link.setAttribute('href', `${baseHref}?user=${encodeURIComponent(currentUser)}`);
        });
    }

    if (logoutBtn && logoutModal) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            clearInterval(logoutDotsInterval);
            isLoggingOut = false;

            const titleEl = logoutModalTitle || logoutModal.querySelector('h3');
            const statusEl = logoutStatusText || logoutModal.querySelector('p');
            const actionsEl = logoutActions || logoutModal.querySelector('.modal-actions');
            const yesBtn = confirmLogoutBtn || logoutModal.querySelector('.btn-yes');
            const noBtn = cancelLogoutBtn || logoutModal.querySelector('.btn-keep');

            if (titleEl) {
                titleEl.textContent = 'Are you sure you want to sign out?';
            }
            if (statusEl) {
                statusEl.textContent = 'You will return to the Environmental Science PIT login screen.';
            }
            if (actionsEl) actionsEl.style.display = 'flex';
            if (yesBtn) yesBtn.disabled = false;
            if (noBtn) noBtn.disabled = false;
            logoutModal.classList.add('show');
        });
    }

    if (logoutModal) {
        logoutModal.addEventListener('click', (e) => {
            const yesTarget = e.target.closest('#confirmLogoutBtn, .btn-yes');
            if (yesTarget) {
                e.preventDefault();
                if (isLoggingOut) return;
                isLoggingOut = true;

                const titleEl = logoutModalTitle || logoutModal.querySelector('h3');
                const statusEl = logoutStatusText || logoutModal.querySelector('p');
                const actionsEl = logoutActions || logoutModal.querySelector('.modal-actions');
                const yesBtn = confirmLogoutBtn || logoutModal.querySelector('.btn-yes');
                const noBtn = cancelLogoutBtn || logoutModal.querySelector('.btn-keep');

                if (titleEl) {
                    titleEl.textContent = 'Returning to Login Page';
                }
                if (yesBtn) yesBtn.disabled = true;
                if (noBtn) noBtn.disabled = true;
                if (actionsEl) actionsEl.style.display = 'none';

                const baseText = 'Logging you off. Redirecting you back to Login page';
                const dots = ['...', '..', '.'];
                let idx = 0;

                if (statusEl) {
                    statusEl.textContent = `${baseText}${dots[0]}`;
                }

                clearInterval(logoutDotsInterval);
                logoutDotsInterval = setInterval(() => {
                    idx = (idx + 1) % dots.length;
                    if (statusEl) {
                        statusEl.textContent = `${baseText}${dots[idx]}`;
                    }
                }, 350);

                setTimeout(() => {
                    clearInterval(logoutDotsInterval);
                    window.location.replace('create.html');
                }, 2100);
                return;
            }

            const cancelTarget = e.target.closest('#cancelLogoutBtn, .btn-keep');
            if (cancelTarget && !isLoggingOut) {
                logoutModal.classList.remove('show');
                return;
            }

            if (e.target === logoutModal && !isLoggingOut) {
                logoutModal.classList.remove('show');
            }
        });
    }

    if (contactForm && sentNote) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const sendBtn = document.getElementById('sendMsgBtn');
            const senderName = document.getElementById('senderName').value.trim();
            const senderSubject = document.getElementById('senderSubject').value.trim();
            const senderMessage = document.getElementById('senderMessage').value.trim();

            const formData = new FormData(contactForm);
            formData.set('access_key', 'c7d35f77-ee1a-4fd8-95f5-ab25290a5c43');
            formData.set('subject', `Environmental Science PIT — ${senderSubject}`);
            formData.set('message', `From: ${senderName}\n\n${senderMessage}`);

            if (sendBtn) {
                sendBtn.disabled = true;
                sendBtn.textContent = 'Sending...';
            }
            sentNote.style.display = 'none';

            try {
                const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                const result = await response.json();

                if (result.success) {
                    sentNote.style.display = 'block';
                    sentNote.textContent = 'Message sent! It has been delivered to Lopez, Elias Niño.';
                    contactForm.reset();
                } else {
                    sentNote.style.display = 'block';
                    sentNote.textContent = result.message || 'Unable to send message right now.';
                }
            } catch (err) {
                sentNote.style.display = 'block';
                sentNote.textContent = 'Connection error while sending. Please check your internet and try again.';
            } finally {
                if (sendBtn) {
                    sendBtn.disabled = false;
                    sendBtn.textContent = 'Send Message';
                }
            }
        });
    }
});