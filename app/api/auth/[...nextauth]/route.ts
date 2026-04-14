import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import User from '@/lib/models/User';

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please enter email and password');
        }
        await dbConnect();

        // -------------------------------------------------------------
        // Master Admin Auto-Initialization
        // -------------------------------------------------------------
        const adminEmail = process.env.ADMIN_EMAIL || 'admin@doccafe.com';
        const adminPassword = process.env.ADMIN_PASSWORD || '@Abc123';

        if (credentials.email === adminEmail) {
          let admin = await User.findOne({ email: adminEmail });
          if (!admin) {
             const h = await bcrypt.hash(adminPassword, 10);
             admin = await User.create({
               name: 'Super Admin',
               email: adminEmail,
               password: h,
               role: 'admin'
             });
          }
          const isValidAdmin = await bcrypt.compare(credentials.password, admin.password);
          if (!isValidAdmin) throw new Error('Invalid Admin Password');
          return { id: admin._id.toString(), email: admin.email, name: admin.name, role: admin.role };
        }

        const user = await User.findOne({ email: credentials.email });

        if (!user || user.isBanned) {
          throw new Error('No user found or account banned');
        }

        const isValid = await bcrypt.compare(credentials.password, user.password);

        if (!isValid) {
          throw new Error('Invalid password');
        }

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }: any) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }: any) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
      }
      return session;
    },
  },
  pages: {
    signIn: '/auth/login',
  },
  session: {
    strategy: 'jwt' as const,
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
