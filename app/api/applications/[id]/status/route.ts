import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import dbConnect from '@/lib/db';
import Application from '@/lib/models/Application';
import Job from '@/lib/models/Job';

export async function PATCH(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;
    const userRole = (session?.user as any)?.role;

    if (!userId || userRole !== 'employer') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    const { status } = await req.json();

    if (!['under_review', 'approved', 'rejected'].includes(status)) {
      return NextResponse.json({ message: 'Invalid status' }, { status: 400 });
    }

    await dbConnect();

    const application = await Application.findById(params.id).populate('jobId');
    if (!application) {
      return NextResponse.json({ message: 'Application not found' }, { status: 404 });
    }

    // Ensure the employer actually owns the job this application is for
    if (application.jobId.employerId.toString() !== userId) {
      return NextResponse.json({ message: 'Not allowed' }, { status: 403 });
    }

    application.status = status;
    await application.save();

    // Core Business Logic requirement: If an employer approves an application, mark Job as filled.
    if (status === 'approved') {
      await Job.findByIdAndUpdate(application.jobId._id, { status: 'filled' });
    }

    return NextResponse.json({ message: 'Application status updated', application });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
