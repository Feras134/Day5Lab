function add(a, b) {
  // BREAK=true is the deliberately introduced failure for Objective 4
  return process.env.BREAK === 'true' ? a - b : a + b;
}
function login(user, pass) {
  return user === 'student' && pass === 'lab123';
}
module.exports = { add, login };
