export function login() {
    return `
        <form action="/submit" method="POST">
            <input type="text" name="username" placeholder="Username" required><br>
            <input type="password" name="password" placeholder="Password" required><br>
            <button>Login</button>
        </form>
    `;
}