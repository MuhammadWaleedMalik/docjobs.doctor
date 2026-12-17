import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import dbConnect from '@/lib/db';
import Application from '@/lib/models/Application';
import Job from '@/lib/models/Job';

export async function POST(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;
    const userRole = (session?.user as any)?.role;

    if (!userId || userRole !== 'job_seeker') {
      return NextResponse.json({ message: 'Only Job Seekers can apply' }, { status: 403 });
    }

    await dbConnect();

    // Check if job exists and is approved
    const job = await Job.findById(params.id);
    if (!job || job.status !== 'approved') {
      return NextResponse.json({ message: 'Job not available' }, { status: 404 });
    }

    // Check if already applied
    const existing = await Application.findOne({ jobId: params.id, seekerId: userId });
    if (existing) {
      return NextResponse.json({ message: 'You have already applied for this job' }, { status: 400 });
    }

    const body = await req.json();

    const application = await Application.create({
      jobId: params.id,
      seekerId: userId,
      status: 'applied',
      coverLetter: body.coverLetter,
      resumeUrl: body.resumeUrl,
      availability: body.availability || 'Negotiable',
    });

    return NextResponse.json({ message: 'Successfully applied to job!', application }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
