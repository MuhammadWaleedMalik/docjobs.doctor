import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import SavedJob from '@/lib/models/SavedJob';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;

    if (!userId) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await dbConnect();

    // Query purely from the junction table and populate job data
    const savedRecords = await SavedJob.find({ userId })
        .populate('jobId', 'title location occupation status')
        .sort({ createdAt: -1 });
    
    const savedJobs = savedRecords.map(record => record.jobId).filter(job => job !== null);

    return NextResponse.json({ savedJobs });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
