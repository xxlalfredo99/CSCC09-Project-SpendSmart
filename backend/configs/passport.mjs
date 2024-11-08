import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { compare } from "bcrypt";
import User from "../models/User.mjs";

// Configure Passport Local Strategy
passport.use(
  new LocalStrategy((email, password, done) => {
    const user = User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const isMatch = compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials." });
    }
    return done(null, user);
  }),
);

// Serialize and deserialize user
passport.serializeUser((user, done) => done(null, user._id));
passport.deserializeUser((_id, done) => {
  const userFound = User.findById(_id);
  done(null, userFound);
});

const passportConfig = {
  initialize: () => passport.initialize(),
  session: () => passport.session(),
};

export default passportConfig;
