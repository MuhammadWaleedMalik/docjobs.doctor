import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Job from '@/lib/models/Job';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user as any;

    if (!user || (user.role !== 'employer' && user.role !== 'admin')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    const data = await req.json();

    await dbConnect();

    // The job status is specifically forced to 'pending' by the model default, 
    // but we can explicitly set it just to be safe.
    const newJob = await Job.create({
      ...data,
      employerId: user.id,
      status: 'pending'
    });

    return NextResponse.json({ message: 'Job created successfully', job: newJob }, { status: 201 });
  } catch (error: any) {
    console.error('Error posting job:', error);
    return NextResponse.json({ message: error.message || 'Error creating job' }, { status: 500 });
  }
}
