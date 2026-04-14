import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import User from '@/lib/models/User';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;

    if (!userId) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    await dbConnect();
    const user = await User.findById(userId).select('-password');
    return NextResponse.json({ user });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;

    if (!userId) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
    }

    const updates = await req.json();
    await dbConnect();

    // Prevent role or sensitive auth modification
    delete updates.role;
    delete updates.password;
    delete updates.email;

    const user = await User.findByIdAndUpdate(userId, { $set: updates }, { new: true }).select('-password');
    return NextResponse.json({ message: 'Profile updated successfully', user });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
