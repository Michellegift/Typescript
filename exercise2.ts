let user = { name: 'John', email: 'john@example.com' }
function getUserEmail(u: { name: string, email: string }): string {
    return u.email + "-- " + u.name
}
console.log(greetUser({ user: 'Ron' }))