import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

// GET - Fetch dashboard statistics (admin only)
export async function GET(request: NextRequest) {
  try {
    // Check custom auth headers first
    const userId = request.headers.get('x-user-id');
    const userRole = request.headers.get('x-user-role');
    
    let isAdmin = false;

    if (userId && userRole) {
      // Custom auth system
      isAdmin = userRole.toLowerCase() === 'admin';
    } else {
      // Fallback to NextAuth
      const session = await auth();
      if (!session?.user) {
        return NextResponse.json(
          { success: false, error: 'Accès non autorisé' },
          { status: 403 }
        );
      }
      isAdmin = session.user.role === 'ADMIN';
    }

    if (!isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Accès non autorisé' },
        { status: 403 }
      );
    }

    // Get basic counts
    const [
      totalAkadja,
      activeAkadja,
      newAkadja,
      maintenanceAkadja,
      totalUsers
    ] = await Promise.all([
      prisma.akadja.count({ where: { isActive: true } }),
      prisma.akadja.count({ where: { isActive: true, status: 'ACTIF' } }),
      prisma.akadja.count({ where: { isActive: true, status: 'NOUVEAU' } }),
      prisma.akadja.count({ where: { isActive: true, status: 'MAINTENANCE' } }),
      prisma.user.count()
    ]);


    // Get statistics by status
    const akadjaByStatus = await prisma.akadja.groupBy({
      by: ['status'],
      where: { isActive: true },
      _count: {
        id: true
      }
    });

    // Get recent akadja (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const recentAkadja = await prisma.akadja.count({
      where: {
        isActive: true,
        createdAt: {
          gte: thirtyDaysAgo
        }
      }
    });

    const stats = {
      overview: {
        totalAkadja,
        activeAkadja,
        newAkadja,
        maintenanceAkadja,
        totalUsers,
        recentAkadja
      },
      byStatus: akadjaByStatus.reduce((acc, item) => {
        acc[item.status] = item._count.id;
        return acc;
      }, {} as Record<string, number>)
    };

    return NextResponse.json({
      success: true,
      data: stats
    });

  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return NextResponse.json(
      { success: false, error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}
