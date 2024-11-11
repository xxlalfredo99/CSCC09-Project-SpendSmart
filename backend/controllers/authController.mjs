import User from '../models/User.mjs';
import { genSalt, hash, compare } from 'bcrypt';

const SALT_ROUNDS = 10;
const TYPES = ['Native', 'Google'];

export const createUser = async (req, res) => {
  try {
    const { email, name, password, age, type } = req.body;

    if (!type || !(TYPES.includes(type))) {
      return res.status(400).json({ message: 'Valid type is required.' });
    }

    if (type === 'Native') {
      if (!email || !password || !name) {
        return res.status(400).json({ message: 'All required fields must be filled.' });
      }

      const existingUser = await User.findOne({ email });

      if (existingUser) {
        return res.status(400).json({ message: 'User already exists.' });
      }

      const salt = await genSalt(SALT_ROUNDS);
      const passwordHash = await hash(password, salt);
      const user = new User({
        email,
        name,
        password: passwordHash,
        type,
        age,
      });
      await user.save();
      res.status(201).json({ message: 'User created successfully.', user });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password, type } = req.body;

    if (!type || !(TYPES.includes(type))) {
      return res.status(400).json({ message: 'Valid type is required.' });
    }

    if (type === 'Native') {
      if (!email || !password) {
        return res.status(400).json({ message: 'All required fields must be filled.' });
      }

      const user = await User.findOne({ email });

      if (!user) {
        return res.status(404).json({ message: 'User not found.' });
      }

      const isMatch = await compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({ message: 'Invalid credentials for user.' });
      }

      // Create a session with Passport after successful login
      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ message: err.message });
        }
        res.status(200).json({ message: 'Login successful.', user });
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const logoutUser = async (req, res) => {
  // Destroy the session with Passport after successful logout
  req.logout(function (err) {
    if (err) {
      return res.status(500).json({ message: 'Failed to logout.' });
    }
    res.status(200).json({ message: 'Logout successful.' });
  });
};

export const getUser = async (req, res) => {
  res.status(200).json({ user: req.session.passport.user });
};
