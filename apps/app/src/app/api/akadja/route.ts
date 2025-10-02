import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

// Schema for creating/updating akadja
const akadjaSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  locationDetails: z.string().optional(),
  status: z.enum(['NOUVEAU', 'ANCIEN', 'ACTIF', 'INACTIF', 'MAINTENANCE']),
  size: z.number().positive().optional(),
  depth: z.number().positive().optional(),
  capacity: z.number().int().positive().optional(),
  ownerName: z.string().optional(),
  ownerContact: z.string().optional(),
  installationDate: z.string().datetime().optional(),
  lastMaintenance: z.string().datetime().optional(),
  nextMaintenance: z.string().datetime().optional(),
  notes: z.string().optional(),
  images: z.array(z.string()).optional(),
  isPublic: z.boolean().default(true),
});

// GET - Fetch all akadja (public endpoint)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const isPublic = searchParams.get('public') !== 'false';

    const where: any = {
      isActive: true,
    };

    // Only show public akadja for non-admin users
    if (isPublic) {
      where.isPublic = true;
    }

    if (status) {
      where.status = status;
    }

    const akadja = await prisma.akadja.findMany({
      where,
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            username: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({
      success: true,
      data: akadja,
      count: akadja.length,
    });
  } catch (error) {
    console.error('Error fetching akadja:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch akadja' },
      { status: 500 }
    );
  }
}

// POST - Create new akadja (admin only)
export async function POST(request: NextRequest) {
  try {
    // Check custom auth headers first
    const userId = request.headers.get('x-user-id');
    const userRole = request.headers.get('x-user-role');
    
    let isAdmin = false;
    let authenticatedUserId = '';

    if (userId && userRole) {
      // Custom auth system
      isAdmin = userRole.toLowerCase() === 'admin';
      authenticatedUserId = userId;
    } else {
      // Fallback to NextAuth
      const session = await auth();
      if (!session?.user) {
        return NextResponse.json(
          { success: false, error: 'Authentication required' },
          { status: 401 }
        );
      }

      // Check if user is admin
      const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { role: true },
      });

      isAdmin = user?.role === 'ADMIN';
      authenticatedUserId = session.user.id;
    }

    if (!isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Admin access required' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validatedData = akadjaSchema.parse(body);

    // Convert date strings to Date objects
    const akadjaData: any = {
      ...validatedData,
      createdById: authenticatedUserId,
    };

    if (validatedData.installationDate) {
      akadjaData.installationDate = new Date(validatedData.installationDate);
    }

    if (validatedData.lastMaintenance) {
      akadjaData.lastMaintenance = new Date(validatedData.lastMaintenance);
    }

    if (validatedData.nextMaintenance) {
      akadjaData.nextMaintenance = new Date(validatedData.nextMaintenance);
    }

    const newAkadja = await prisma.akadja.create({
      data: akadjaData,
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            username: true,
          },
        },
      },
    });

    // Log the action
    await prisma.adminLog.create({
      data: {
        adminId: authenticatedUserId,
        action: 'CREATE',
        entity: 'Akadja',
        entityId: newAkadja.id,
        description: `Created akadja: ${newAkadja.name}`,
        newValues: akadjaData,
      },
    });

    return NextResponse.json({
      success: true,
      data: newAkadja,
      message: 'Akadja created successfully',
    });
  } catch (error) {
    console.error('Error creating akadja:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'Failed to create akadja' },
      { status: 500 }
    );
  }
}
