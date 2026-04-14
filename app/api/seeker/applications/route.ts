import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Application from '@/lib/models/Application';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;
    const userRole = (session?.user as any)?.role;

    if (!userId || userRole !== 'job_seeker') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await dbConnect();

    const applications = await Application.find({ seekerId: userId })
      .populate('jobId', 'title employerId location status')
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ applications });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
