// Utilitaire pour vérifier et comparer les données akadja

export interface DataSourceComparison {
  qgisData: {
    available: boolean
    count: number
    totalSurface: number
    types: string[]
    communes: string[]
  }
  databaseData: {
    available: boolean
    count: number
    // Ajoutez d'autres métriques selon vos besoins
  }
}

export async function checkDataSources(): Promise<DataSourceComparison> {
  const result: DataSourceComparison = {
    qgisData: {
      available: false,
      count: 0,
      totalSurface: 0,
      types: [],
      communes: []
    },
    databaseData: {
      available: false,
      count: 0
    }
  }

  // Vérifier les données QGIS
  try {
    const qgisResponse = await fetch('/data/akadja-data.json')
    if (qgisResponse.ok) {
      const qgisData = await qgisResponse.json() as any
      result.qgisData.available = true
      result.qgisData.count = qgisData.features?.length || 0
      result.qgisData.totalSurface = qgisData.features?.reduce(
        (sum: number, feature: any) => sum + (feature.properties.superficie || 0), 
        0
      ) || 0
      result.qgisData.types = [...new Set(
        qgisData.features?.map((f: any) => f.properties.type) || []
      )].filter(Boolean) as string[]
      result.qgisData.communes = [...new Set(
        qgisData.features?.map((f: any) => f.properties.commune) || []
      )].filter(Boolean) as string[]
    }
  } catch (error) {
    console.warn('Données QGIS non disponibles:', error)
  }

  // Vérifier les données de la base de données
  try {
    const dbResponse = await fetch('/api/akadja?public=true')
    if (dbResponse.ok) {
      const dbData = await dbResponse.json() as any
      result.databaseData.available = dbData.success
      result.databaseData.count = dbData.data?.length || 0
    }
  } catch (error) {
    console.warn('Données de base de données non disponibles:', error)
  }

  return result
}

export function getDataSourceStatus(comparison: DataSourceComparison): {
  primary: 'qgis' | 'database' | 'none'
  message: string
} {
  if (comparison.qgisData.available && comparison.qgisData.count > 0) {
    return {
      primary: 'qgis',
      message: `Utilisation des données QGIS (${comparison.qgisData.count} akadja)`
    }
  } else if (comparison.databaseData.available && comparison.databaseData.count > 0) {
    return {
      primary: 'database',
      message: `Utilisation des données de base (${comparison.databaseData.count} akadja)`
    }
  } else {
    return {
      primary: 'none',
      message: 'Aucune donnée disponible'
    }
  }
}
