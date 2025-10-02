import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET - Test endpoint to check database connection and data
export async function GET(request: NextRequest) {
  try {
    console.log('🔍 Testing database connection...')

    // Test basic connection
    const akadjaCount = await prisma.akadja.count()
    console.log(`📊 Total akadja in database: ${akadjaCount}`)

    if (akadjaCount === 0) {
      return NextResponse.json({
        success: true,
        message: 'Database connected but no akadja found',
        data: {
          totalAkadja: 0,
          needsSeeding: true,
          suggestion: 'Run the seed script to add test data'
        }
      })
    }

    // Get basic stats
    const [
      totalAkadja,
      activeAkadja,
      newAkadja,
      maintenanceAkadja
    ] = await Promise.all([
      prisma.akadja.count({ where: { isActive: true } }),
      prisma.akadja.count({ where: { isActive: true, status: 'ACTIF' } }),
      prisma.akadja.count({ where: { isActive: true, status: 'NOUVEAU' } }),
      prisma.akadja.count({ where: { isActive: true, status: 'MAINTENANCE' } })
    ])

    // Get sample data
    const sampleAkadja = await prisma.akadja.findMany({
      take: 3,
      select: {
        id: true,
        name: true,
        zone: true,
        status: true,
        type: true,
        createdAt: true
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Database test successful',
      data: {
        counts: {
          totalAkadja,
          activeAkadja,
          newAkadja,
          maintenanceAkadja
        },
        sampleData: sampleAkadja,
        databaseStatus: 'Connected and populated'
      }
    })

  } catch (error) {
    console.error('❌ Database test error:', error)
    return NextResponse.json({
      success: false,
      error: 'Database connection failed',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
