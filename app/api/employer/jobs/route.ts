import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Job from '@/lib/models/Job';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;
    const userRole = (session?.user as any)?.role;

    if (!userId || userRole !== 'employer') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await dbConnect();

    // Fetch jobs owned by this specific employer excluding closed/historical records
    const jobs = await Job.find({ 
      employerId: userId, 
      status: { $nin: ['filled', 'rejected'] } 
    }).sort({ createdAt: -1 }).lean();
    
    return NextResponse.json({ jobs });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
