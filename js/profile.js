/* =========================================
   PROFILE & AUTH MODULE
   =========================================
   Responsibilities:
   - Login / Register forms with strict validation
   - Session persistence
   - Wallet display
   - Deposit validation (multiples of 10, 10–1000)
*/

function initProfile() {
    const guestView = document.getElementById('auth-guest-view');
    const userView = document.getElementById('auth-user-view');
    const profileUsername = document.getElementById('profile-username');
    const profileEmail = document.getElementById('profile-email');
    const profilePhone = document.getElementById('profile-phone');
    const walletBalance = document.getElementById('wallet-balance');

    function renderAuthState() {
        const session = getSession();
        if (session && guestView && userView) {
            guestView.classList.add('hidden');
            userView.classList.remove('hidden');
            if (profileUsername) profileUsername.textContent = session.username || '—';
            if (profileEmail) profileEmail.textContent = session.email || '—';
            if (profilePhone) profilePhone.textContent = session.phone || '—';
            if (walletBalance) walletBalance.textContent = getCredits().toLocaleString();
        } else if (guestView && userView) {
            guestView.classList.remove('hidden');
            userView.classList.add('hidden');
        }
    }

    renderAuthState();

    /* Login */
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailIn = document.getElementById('login-email');
            const passIn = document.getElementById('login-password');
            const emailErr = document.getElementById('login-email-error');
            const passErr = document.getElementById('login-password-error');
            const successMsg = document.getElementById('login-success');

            if (emailErr) emailErr.style.display = 'none';
            if (passErr) passErr.style.display = 'none';
            if (successMsg) successMsg.style.display = 'none';

            const email = (emailIn?.value || '').trim().toLowerCase();
            const password = passIn?.value || '';

            const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            const passValid = password.length >= 6;

            if (!emailValid && emailErr) emailErr.style.display = 'block';
            if (!passValid && passErr) passErr.style.display = 'block';
            if (!emailValid || !passValid) return;

            const user = getUserByEmail(email);
            if (!user || user.password !== password) {
                if (emailErr) { emailErr.textContent = 'Invalid email or password.'; emailErr.style.display = 'block'; }
                return;
            }

            setSession({ username: user.username, email: user.email, phone: user.phone });

            if (successMsg) {
                successMsg.textContent = `✅ Welcome back, ${user.username}!`;
                successMsg.style.display = 'block';
            }

            renderAuthState();
        });
    }

    /* Register */
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const username = (document.getElementById('reg-username')?.value || '').trim();
            const email = (document.getElementById('reg-email')?.value || '').trim().toLowerCase();
            const phone = (document.getElementById('reg-phone')?.value || '').trim();
            const password = document.getElementById('reg-password')?.value || '';
            const confirm = document.getElementById('reg-confirm')?.value || '';
            const successMsg = document.getElementById('register-success');

            ['reg-username-error', 'reg-email-error', 'reg-phone-error', 'reg-password-error', 'reg-confirm-error'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.style.display = 'none';
            });
            if (successMsg) successMsg.style.display = 'none';

            let valid = true;

            if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
                const el = document.getElementById('reg-username-error');
                if (el) el.style.display = 'block';
                valid = false;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                const el = document.getElementById('reg-email-error');
                if (el) el.style.display = 'block';
                valid = false;
            }
            if (!/^[0-9]{10,15}$/.test(phone)) {
                const el = document.getElementById('reg-phone-error');
                if (el) el.style.display = 'block';
                valid = false;
            }
            if (password.length < 6) {
                const el = document.getElementById('reg-password-error');
                if (el) el.style.display = 'block';
                valid = false;
            }
            if (password !== confirm) {
                const el = document.getElementById('reg-confirm-error');
                if (el) el.style.display = 'block';
                valid = false;
            }

            if (!valid) return;

            if (getUserByEmail(email)) {
                const el = document.getElementById('reg-email-error');
                if (el) { el.textContent = 'An account with this email already exists.'; el.style.display = 'block'; }
                return;
            }

            saveUser({ username, email, phone, password, createdAt: Date.now() });
            setSession({ username, email, phone });

            if (successMsg) {
                successMsg.textContent = `✅ Account created! Welcome, ${username}.`;
                successMsg.style.display = 'block';
            }

            registerForm.reset();
            renderAuthState();
        });
    }

    /* Logout */
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            clearSession();
            safeSet('ej_casino_credits', '50');
            window.location.reload();
        });
    }

    /* Deposit */
    const depositForm = document.getElementById('deposit-form');
    if (depositForm) {
        depositForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!isLoggedIn()) {
                alert('Please log in to deposit credits.');
                return;
            }

            const amountIn = document.getElementById('deposit-amount');
            const errorMsg = document.getElementById('deposit-error');
            const successMsg = document.getElementById('deposit-success');

            if (errorMsg) errorMsg.style.display = 'none';
            if (successMsg) successMsg.style.display = 'none';

            const raw = amountIn?.value || '';
            const val = parseInt(raw, 10);

            // STRICT: integer, 10-1000, multiple of 10, no decimals/scientific
            const valid = Number.isInteger(val) && val >= 10 && val <= 1000 && val % 10 === 0 && raw.indexOf('.') === -1 && raw.indexOf('e') === -1;

            if (!valid) {
                if (errorMsg) errorMsg.style.display = 'block';
                return;
            }

            const newTotal = getCredits() + val;
            setCredits(newTotal);

            if (successMsg) {
                successMsg.textContent = `✅ Added ${val} credits! New balance: ${newTotal}`;
                successMsg.style.display = 'block';
            }

            if (walletBalance) walletBalance.textContent = newTotal.toLocaleString();
            depositForm.reset();
        });
    }
}