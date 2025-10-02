import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

// Schema for updating akadja
const updateAkadjaSchema = z.object({
  name: z.string().min(1, 'Name is required').optional(),
  description: z.string().optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  locationDetails: z.string().optional(),
  status: z.enum(['NOUVEAU', 'ANCIEN', 'ACTIF', 'INACTIF', 'MAINTENANCE']).optional(),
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
  isPublic: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

// GET - Fetch single akadja by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const akadja = await prisma.akadja.findUnique({
      where: { id },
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

    if (!akadja) {
      return NextResponse.json(
        { success: false, error: 'Akadja not found' },
        { status: 404 }
      );
    }

    // Check if akadja is public or user is admin
    const session = await auth();
    const isAdmin = session?.user && 
      (await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { role: true },
      }))?.role === 'ADMIN';

    if (!akadja.isPublic && !isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Access denied' },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      data: akadja,
    });
  } catch (error) {
    console.error('Error fetching akadja:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch akadja' },
      { status: 500 }
    );
  }
}

// PUT - Update akadja (admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const { id } = params;
    const body = await request.json();
    const validatedData = updateAkadjaSchema.parse(body);

    // Check if akadja exists
    const existingAkadja = await prisma.akadja.findUnique({
      where: { id },
    });

    if (!existingAkadja) {
      return NextResponse.json(
        { success: false, error: 'Akadja not found' },
        { status: 404 }
      );
    }

    // Convert date strings to Date objects
    const updateData: any = { ...validatedData };

    if (validatedData.installationDate) {
      updateData.installationDate = new Date(validatedData.installationDate);
    }

    if (validatedData.lastMaintenance) {
      updateData.lastMaintenance = new Date(validatedData.lastMaintenance);
    }

    if (validatedData.nextMaintenance) {
      updateData.nextMaintenance = new Date(validatedData.nextMaintenance);
    }

    const updatedAkadja = await prisma.akadja.update({
      where: { id },
      data: updateData,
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
        action: 'UPDATE',
        entity: 'Akadja',
        entityId: id,
        description: `Updated akadja: ${updatedAkadja.name}`,
        oldValues: existingAkadja,
        newValues: updateData,
      },
    });

    return NextResponse.json({
      success: true,
      data: updatedAkadja,
      message: 'Akadja updated successfully',
    });
  } catch (error) {
    console.error('Error updating akadja:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'Failed to update akadja' },
      { status: 500 }
    );
  }
}

// DELETE - Delete akadja (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const { id } = params;

    // Check if akadja exists
    const existingAkadja = await prisma.akadja.findUnique({
      where: { id },
    });

    if (!existingAkadja) {
      return NextResponse.json(
        { success: false, error: 'Akadja not found' },
        { status: 404 }
      );
    }

    // Soft delete by setting isActive to false
    const deletedAkadja = await prisma.akadja.update({
      where: { id },
      data: { isActive: false },
    });

    // Log the action
    await prisma.adminLog.create({
      data: {
        adminId: authenticatedUserId,
        action: 'DELETE',
        entity: 'Akadja',
        entityId: id,
        description: `Deleted akadja: ${existingAkadja.name}`,
        oldValues: existingAkadja,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Akadja deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting akadja:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete akadja' },
      { status: 500 }
    );
  }
}
