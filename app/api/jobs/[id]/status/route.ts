import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import dbConnect from '@/lib/db';
import Job from '@/lib/models/Job';

export async function PATCH(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getServerSession(authOptions);
    const userRole = (session?.user as any)?.role;

    if (userRole !== 'admin') {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    const { status } = await req.json();

    if (!['pending', 'approved', 'rejected', 'filled'].includes(status)) {
      return NextResponse.json({ message: 'Invalid status' }, { status: 400 });
    }

    await dbConnect();

    const job = await Job.findByIdAndUpdate(params.id, { status }, { new: true });
    
    return NextResponse.json({ message: 'Job status updated', job });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
