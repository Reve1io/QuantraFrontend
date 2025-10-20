export const quantraApi = {
    async loginUser(email, password) {
        try {
            const response = await fetch(`http://158.255.6.247:3000/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            })

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.message || "Ошибка входа");
            }
            const data = await response.json();
            return data;
        } catch (error) {
            console.error("Ошибка авторизации:", error.message)
            throw error;
        }
    },
};