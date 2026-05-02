export function validateUsername(username) {
	if (!username) {
		return { valid: false, message: 'Username is required' };
	}

	if (username.includes('@')) {
		return { valid: false, message: 'Please enter your username, not your email address' };
	}

	if (username.length < 3) {
		return { valid: false, message: 'Username must be at least 3 characters' };
	}

	return { valid: true };
}

export function validateUsernameOrEmail(value) {
	if (!value) {
		return { valid: false, message: 'Username or email is required' };
	}

	const looksLikeEmail = value.includes('@')

	if (looksLikeEmail) {
		return validateEmail(value)
	}

	return validateUsername(value)
}

export function validateEmail(value) {
	if (!value || !value.trim()) {
		return { valid: false, message: 'Email address is required.' };
	}

	//Structure: local@domain.tld
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
	if (!emailRegex.test(value.trim())) {
		return { valid: false, message: 'Please enter a valid email address.' };
	}

	return { valid: true };
}

export function validatePassword(value) {
	if (!value) {
		return { valid: false, message: 'Password is required.' };
	}

	if (value.length < 1) {
		return { valid: false, message: 'Password cannot be empty.' };
	}

	return { valid: true };
}

export function runValidations(validations, values) {
	const errors = {};

	for (const [field, validator] of Object.entries(validations)) {
		
		const result = validator(values[field]);
		if (!result.valid) {
			errors[field] = result.message;
		}
	}

	return errors;
}