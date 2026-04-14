import mongoose, { Schema, model, models } from 'mongoose';

const ApplicationSchema = new Schema(
  {
    jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true },
    seekerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['applied', 'under_review', 'approved', 'rejected'],
      default: 'applied',
    },
    resumeUrl: { type: String },
    coverLetter: { type: String },
    availability: { type: String, default: 'Negotiable' },
  },
  { timestamps: true }
);

const Application = models.Application || model('Application', ApplicationSchema);

export default Application;
