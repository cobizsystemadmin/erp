export const authConfig = {
	loginIdentifier: 'email', 
	// options: 'email', 'username', 'usernameOrEmail'

	labels: {
		email: 'Email address',
		username: 'Username',
		usernameOrEmail: 'Username or email',
	},

	placeholders: {
		email: 'you@company.com',
		username: 'your username',
		usernameOrEmail: 'you@company.com or username',
	},
}

export function safeText(el, text) {
  	if (el) el.textContent = text;
}