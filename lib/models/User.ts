import mongoose, { Schema, model, models } from 'mongoose';

const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },
    age: { type: Number },
    profession: { type: String },
    company: { type: String },
    experience: { type: Number },
    country: { type: String },
    city: { type: String },
    role: {
      type: String,
      enum: ['job_seeker', 'employer', 'admin'],
      default: 'job_seeker',
    },
    // Extended Profile details
    age: { type: Number },
    company: { type: String },
    profession: { type: String },
    experience: { type: Number },
    description: { type: String },
    city: { type: String },
    state: { type: String },
    phone: { type: String },

    isBanned: { type: Boolean, default: false },
    savedJobs: [{ type: Schema.Types.ObjectId, ref: 'Job' }],
  },
  { timestamps: true }
);

const User = models.User || model('User', UserSchema);

export default User;
