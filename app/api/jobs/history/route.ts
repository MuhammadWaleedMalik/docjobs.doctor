import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Job from '@/lib/models/Job';
import Application from '@/lib/models/Application';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;
    const userRole = (session?.user as any)?.role;

    if (!userId) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await dbConnect();

    let jobs = [];

    if (userRole === 'admin') {
      // Admins see all logically deleted/historical jobs
      jobs = await Job.find({ status: { $in: ['filled', 'rejected'] } }).sort({ updatedAt: -1 });
    } else if (userRole === 'employer') {
      // Employers uniquely resolve their own offline jobs
      jobs = await Job.find({ employerId: userId, status: { $in: ['filled', 'rejected'] } }).sort({ updatedAt: -1 });
    } else if (userRole === 'job_seeker') {
      // Job Seekers get access to the legacy vault only for jobs they actively pushed an application towards before it was closed
      const applications = await Application.find({ seekerId: userId });
      const appliedJobIds = applications.map(app => app.jobId);
      jobs = await Job.find({ 
         _id: { $in: appliedJobIds }, 
         status: { $in: ['filled', 'rejected'] } 
      }).sort({ updatedAt: -1 });
    }

    return NextResponse.json({ jobs });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
