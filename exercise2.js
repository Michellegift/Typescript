var user = { name: 'John', email: 'john@example.com' };
function getUserEmail(u) {
    return u.email + "-- " + u.name;
}
console.log(greetUser({ user: 'Ron' }));
