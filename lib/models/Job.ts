import mongoose, { Schema, model, models } from 'mongoose';

const JobSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    employerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'filled'],
      default: 'pending',
    },
    // Filters
    occupation: { 
      type: String, 
      required: true,
      enum: [
        'Certified Anesthesiologist Assistant', 
        'CRNA', 
        'Midwife', 
        'Nurse Practitioner', 
        'Physician'
      ]
    },
    specialty: { type: String },
    positionType: { type: String },
    degree: { type: String },
    workEnvironment: { type: String },
    location: {
      state: { type: String },
      city: { type: String },
    },
    experienceYears: { type: Number },
    visaSponsorship: { type: Boolean, default: false },
    employerName: { type: String },
    salaryMin: { type: Number },
    salaryMax: { type: Number },
  },
  { timestamps: true }
);

const Job = models.Job || model('Job', JobSchema);

export default Job;
