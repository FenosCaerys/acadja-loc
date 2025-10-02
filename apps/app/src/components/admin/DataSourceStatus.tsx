"use client"

import { useState, useEffect } from "react"
import { Card, CardBody } from "@nextui-org/card"
import { Chip } from "@nextui-org/chip"
import { Database, Map, AlertCircle, CheckCircle } from "lucide-react"
import { checkDataSources, DataSourceComparison, getDataSourceStatus } from "@/utils/checkAkadjaData"

export default function DataSourceStatus() {
  const [comparison, setComparison] = useState<DataSourceComparison | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await checkDataSources()
        setComparison(result)
      } catch (error) {
        console.error('Erreur lors de la vérification des sources de données:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  if (loading) {
    return (
      <Card>
        <CardBody>
          <div className="flex items-center gap-2">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
            <span className="text-sm text-gray-600">Vérification des sources de données...</span>
          </div>
        </CardBody>
      </Card>
    )
  }

  if (!comparison) {
    return (
      <Card>
        <CardBody>
          <div className="flex items-center gap-2 text-red-600">
            <AlertCircle className="h-4 w-4" />
            <span className="text-sm">Erreur lors de la vérification des données</span>
          </div>
        </CardBody>
      </Card>
    )
  }

  const status = getDataSourceStatus(comparison)

  return (
    <Card>
      <CardBody>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-gray-900">Sources de données</h4>
            <Chip
              color={status.primary === 'qgis' ? 'success' : status.primary === 'database' ? 'warning' : 'danger'}
              size="sm"
              variant="flat"
            >
              {status.message}
            </Chip>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Données QGIS */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className={`p-2 rounded-full ${
                comparison.qgisData.available ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
              }`}>
                <Map className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">Données QGIS</span>
                  {comparison.qgisData.available ? (
                    <CheckCircle className="h-3 w-3 text-green-600" />
                  ) : (
                    <AlertCircle className="h-3 w-3 text-gray-400" />
                  )}
                </div>
                <div className="text-xs text-gray-600">
                  {comparison.qgisData.available ? (
                    <>
                      {comparison.qgisData.count} akadja • {(comparison.qgisData.totalSurface / 10000).toFixed(1)} ha
                      <br />
                      {comparison.qgisData.types.length} types • {comparison.qgisData.communes.length} communes
                    </>
                  ) : (
                    'Non disponible'
                  )}
                </div>
              </div>
            </div>

            {/* Données base de données */}
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className={`p-2 rounded-full ${
                comparison.databaseData.available ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'
              }`}>
                <Database className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">Base de données</span>
                  {comparison.databaseData.available ? (
                    <CheckCircle className="h-3 w-3 text-blue-600" />
                  ) : (
                    <AlertCircle className="h-3 w-3 text-gray-400" />
                  )}
                </div>
                <div className="text-xs text-gray-600">
                  {comparison.databaseData.available ? (
                    `${comparison.databaseData.count} akadja`
                  ) : (
                    'Non disponible'
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Recommandation */}
          {comparison.qgisData.available && comparison.qgisData.count > 0 && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                <div className="text-sm">
                  <div className="font-medium text-green-800">Données QGIS disponibles</div>
                  <div className="text-green-700">
                    Les données importées de QGIS sont prêtes à être utilisées avec {comparison.qgisData.count} akadja 
                    couvrant {(comparison.qgisData.totalSurface / 10000).toFixed(1)} hectares.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardBody>
    </Card>
  )
}
