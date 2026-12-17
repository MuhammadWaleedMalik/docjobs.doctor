import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-options';
import dbConnect from '@/lib/db';
import SavedJob from '@/lib/models/SavedJob';

export async function POST(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;

    if (!userId) {
      return NextResponse.json({ message: 'Must be logged in to save jobs' }, { status: 403 });
    }

    await dbConnect();

    const existingSave = await SavedJob.findOne({ userId, jobId: params.id });
    
    if (existingSave) {
      await SavedJob.deleteOne({ _id: existingSave._id });
      return NextResponse.json({ message: 'Job removed from saved list', isSaved: false }, { status: 200 });
    } else {
      await SavedJob.create({ userId, jobId: params.id });
      return NextResponse.json({ message: 'Job saved successfully', isSaved: true }, { status: 200 });
    }

  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
