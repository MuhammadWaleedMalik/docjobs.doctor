import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Application from '@/lib/models/Application';
import Job from '@/lib/models/Job';

// Get applications for the jobs posted by the employer
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;
    const userRole = (session?.user as any)?.role;

    if (!userId || userRole !== 'employer') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await dbConnect();

    // Find all jobs owned by employer
    const employerJobs = await Job.find({ employerId: userId }).select('_id title');
    const jobIds = employerJobs.map(job => job._id);

    // Find applications for these jobs
    const applications = await Application.find({ jobId: { $in: jobIds } })
      .populate('seekerId', 'name email phone profession experience city state')
      .populate('jobId', 'title')
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ applications });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
