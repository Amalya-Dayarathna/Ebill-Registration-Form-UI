document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const sendMobileOTPBtn = document.getElementById('sendMobileOTP');
    const sendEmailOTPBtn = document.getElementById('sendEmailOTP');
    const mobileInput = document.getElementById('mobile');
    const emailInput = document.getElementById('email');
    const mobileOTPInput = document.getElementById('mobileOTP');
    const emailOTPInput = document.getElementById('emailOTP');
    const verifyMobileOTPBtn = document.getElementById('verifyMobileOTP');
    const verifyEmailOTPBtn = document.getElementById('verifyEmailOTP');
    const resendMobileOTPBtn = document.getElementById('resendMobileOTP');
    const resendEmailOTPBtn = document.getElementById('resendEmailOTP');

    let mobileVerified = false;
    let emailVerified = false;

    const mobileOTPModal = new bootstrap.Modal(document.getElementById('mobileOTPModal'));
    const emailOTPModal = new bootstrap.Modal(document.getElementById('emailOTPModal'));

    // Send Mobile OTP
    sendMobileOTPBtn.addEventListener('click', function() {
        if (mobileInput.checkValidity()) {
            mobileOTPModal.show();
            mobileOTPInput.value = '';
            alert('OTP sent to your mobile number');
        } else {
            mobileInput.classList.add('is-invalid');
        }
    });

    // Send Email OTP
    sendEmailOTPBtn.addEventListener('click', function() {
        if (emailInput.checkValidity()) {
            emailOTPModal.show();
            emailOTPInput.value = '';
            alert('OTP sent to your email address');
        } else {
            emailInput.classList.add('is-invalid');
        }
    });

    // Verify Mobile OTP
    verifyMobileOTPBtn.addEventListener('click', function() {
        if (mobileOTPInput.value.length === 6) {
            mobileVerified = true;
            document.getElementById('mobileVerified').style.display = 'block';
            sendMobileOTPBtn.textContent = 'Verified';
            sendMobileOTPBtn.disabled = true;
            sendMobileOTPBtn.classList.remove('btn-outline-secondary');
            sendMobileOTPBtn.classList.add('btn-success');
            mobileOTPModal.hide();
            alert('Mobile number verified successfully!');
        } else {
            mobileOTPInput.classList.add('is-invalid');
        }
    });

    // Verify Email OTP
    verifyEmailOTPBtn.addEventListener('click', function() {
        if (emailOTPInput.value.length === 6) {
            emailVerified = true;
            document.getElementById('emailVerified').style.display = 'block';
            sendEmailOTPBtn.textContent = 'Verified';
            sendEmailOTPBtn.disabled = true;
            sendEmailOTPBtn.classList.remove('btn-outline-secondary');
            sendEmailOTPBtn.classList.add('btn-success');
            emailOTPModal.hide();
            alert('Email address verified successfully!');
        } else {
            emailOTPInput.classList.add('is-invalid');
        }
    });

    // Resend Mobile OTP
    resendMobileOTPBtn.addEventListener('click', function() {
        mobileOTPInput.value = '';
        alert('OTP resent to your mobile number');
    });

    // Resend Email OTP
    resendEmailOTPBtn.addEventListener('click', function() {
        emailOTPInput.value = '';
        alert('OTP resent to your email address');
    });

    // Form validation
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        event.stopPropagation();

        let isValid = true;

        // Check all form fields
        const inputs = form.querySelectorAll('input[required]');
        inputs.forEach(input => {
            if (!input.checkValidity()) {
                input.classList.add('is-invalid');
                isValid = false;
            } else {
                input.classList.remove('is-invalid');
                input.classList.add('is-valid');
            }
        });

        if (isValid && mobileVerified && emailVerified) {
            alert('Registration successful!');
            console.log('Form data:', new FormData(form));
        } else if (isValid) {
            alert('Please verify both mobile number and email address.');
        }

        form.classList.add('was-validated');
    });

    // Real-time validation
    const allInputs = form.querySelectorAll('input');
    allInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.checkValidity()) {
                this.classList.remove('is-invalid');
                this.classList.add('is-valid');
            } else {
                this.classList.remove('is-valid');
                this.classList.add('is-invalid');
            }
        });
    });

    // Clear invalid state when typing in OTP fields
    mobileOTPInput.addEventListener('input', function() {
        this.classList.remove('is-invalid');
    });

    emailOTPInput.addEventListener('input', function() {
        this.classList.remove('is-invalid');
    });
});