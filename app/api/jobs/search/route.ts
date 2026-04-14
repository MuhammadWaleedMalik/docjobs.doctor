import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Job from '@/lib/models/Job';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const keyword = searchParams.get('keyword');
    const location = searchParams.get('location');
    const occupation = searchParams.get('occupation');
    const positionType = searchParams.get('positionType');
    
    await dbConnect();

    const query: any = { status: 'approved' };
    
    // Process the dynamic search patterns robustly
    if (keyword && keyword.trim() !== '') {
      const regex = new RegExp(keyword, 'i');
      query.$or = [
        { title: regex },
        { description: regex },
        { specialty: regex }
      ];
    }

    if (location && location !== 'all') {
      query['location.state'] = new RegExp(`^${location}$`, 'i');
    }
    
    if (occupation && occupation !== 'all') {
      query.occupation = new RegExp(`^${occupation}$`, 'i');
    }
    
    if (positionType && positionType !== 'all') {
      query.positionType = positionType;
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 }).lean();
    
    return NextResponse.json({ jobs });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
