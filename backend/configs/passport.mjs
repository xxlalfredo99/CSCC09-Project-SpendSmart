// configs/passport.mjs

import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { compare } from 'bcrypt';
import User from '../models/User.mjs';

// Configure Passport Local Strategy
passport.use(
  new LocalStrategy(
    { usernameField: 'email' }, // Specify that the username field is 'email'
    async (email, password, done) => {
      try {
        const user = await User.findOne({ email });

        if (!user) {
          return done(null, false, { message: 'User not found.' });
        }

        const isMatch = await compare(password, user.password);

        if (!isMatch) {
          return done(null, false, { message: 'Invalid credentials.' });
        }

        return done(null, user);
      } catch (error) {
        console.error('Error in LocalStrategy:', error);
        return done(error);
      }
    }
  )
);

// Serialize and deserialize user
passport.serializeUser((user, done) => done(null, user._id));

passport.deserializeUser(async (_id, done) => {
  try {
    const userFound = await User.findById(_id);
    done(null, userFound);
  } catch (error) {
    done(error, null);
  }
});

// Middleware to check authentication
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    console.log('req.session:', req.session);
    return next();
  }
  res.status(401).json({ message: 'Unauthorized: Please log in first.' });
};

export { isAuthenticated };
export default passport;
