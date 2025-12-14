const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const users = [];

function register(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "email & password wajib" });
  }

  const exists = users.find((u) => u.email === email);
  if (exists) {
    return res.status(409).json({ message: "email sudah terdaftar" });
  }

  const passwordHash = bcrypt.hashSync(password, 10);

  const newUser = {
  id: users.length + 1,
  email,
  passwordHash,
  role: "user"
};

  users.push(newUser);

  return res.status(201).json({
    message: "register sukses",
    data: { id: newUser.id, email: newUser.email },
  });
}

function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "email & password wajib" });
  }

  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(401).json({ message: "email/password salah" });
  }

  const ok = bcrypt.compareSync(password, user.passwordHash);
  if (!ok) {
    return res.status(401).json({ message: "email/password salah" });
  }

  const token = jwt.sign(
  {
    id: user.id,
    email: user.email,
    role: user.role
  },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);

  return res.json({ message: "login sukses", token });
}

module.exports = { register, login };
