const User = require("./Models/User");
const register = async (data) => {
  const hashedPassword = await bcrypt.hash(data.Password, 10);
  try {
    const query = await User.findOne({ username: data.UserName });
    if (query) {
      throw Error("User already exists");
    } else {
      const user = new User({
        username: data.UserName,
        password: hashedPassword,
      });
      User.save();
      return { ok: true };
    }
  } catch (err) {
    return {
      ok: false,
      error: err.message,
    };
  }
};

const login = async (data) => {
  try {
    const user = await User.findOne({ username: data.UserName });
    if (!user) {
      throw Error("User does not exists");
    } else {
      const match = await bcrypt.compare(data.Password, user.password);
      if (!match) {
        throw Error("Invalid credentials");
      } else {
        const token = jwt.sign(
          { id: user._id, role: user.Role, UserName: user.UserName },
          process.env.JWT_SECRET,
          {
            expiresIn: "1d",
          }
        );
        return { ok: true, token };
      }
    }
  } catch (err) {
    return { ok: false, error: err.message };
  }
};

module.exports = {
  register,
  login,
};
