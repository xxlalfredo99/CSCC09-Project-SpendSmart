import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  email: { type: String, unique: true, required: true },
  name: { type: String, required: true },
  password: { type: String },
  type: { type: String, enum: ['Native', 'Google'], required: true },
  googleToken: { type: String },
  googleRefreshToken: { type: String },
  age: { type: Number },
  dateCreated: { type: Date, default: Date.now },
});

const User = mongoose.model('User', userSchema);

export default User;
