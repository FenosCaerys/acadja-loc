"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Bell, Check, X, MapPin, CreditCard, AlertTriangle, Info, CheckCircle } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"

interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  date: string
  read: boolean
  action?: {
    label: string
    url: string
  }
}

export default function NotificationsPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  useEffect(() => {
    // Simuler des notifications contextuelles à l'application
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'success',
        title: 'Paiement réussi',
        message: 'Votre paiement d\'impôt foncier de 68 574 XOF a été traité avec succès.',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        read: false,
        action: {
          label: 'Voir le reçu',
          url: '/fr/historique'
        }
      },
      {
        id: '2',
        type: 'info',
        title: 'Nouvelle parcelle ajoutée',
        message: 'Votre parcelle à Cocody a été enregistrée avec succès dans le système.',
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        read: true,
        action: {
          label: 'Voir mes parcelles',
          url: '/fr/mes-parcelles'
        }
      },
      {
        id: '3',
        type: 'warning',
        title: 'Échéance proche',
        message: 'Votre impôt foncier arrive à échéance dans 30 jours. Pensez à effectuer votre paiement.',
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        read: false,
        action: {
          label: 'Payer maintenant',
          url: '/fr/accueil'
        }
      },
      {
        id: '4',
        type: 'error',
        title: 'Échec du paiement',
        message: 'Votre tentative de paiement de 45 000 XOF a échoué. Veuillez réessayer.',
        date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        read: true,
        action: {
          label: 'Réessayer',
          url: '/fr/accueil'
        }
      },
      {
        id: '5',
        type: 'info',
        title: 'Mise à jour de profil',
        message: 'Vos informations personnelles ont été mises à jour avec succès.',
        date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        read: true
      },
      {
        id: '6',
        type: 'success',
        title: 'Calcul d\'impôt terminé',
        message: 'Le calcul de votre impôt foncier pour 2024 a été finalisé.',
        date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
        read: true,
        action: {
          label: 'Voir les détails',
          url: '/fr/accueil'
        }
      }
    ]

    setNotifications(mockNotifications)
  }, [])

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'error':
        return <X className="h-5 w-5 text-red-600" />
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case 'info':
        return <Info className="h-5 w-5 text-blue-600" />
    }
  }

  const getBgColor = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200'
      case 'error':
        return 'bg-red-50 border-red-200'
      case 'warning':
        return 'bg-yellow-50 border-yellow-200'
      case 'info':
        return 'bg-blue-50 border-blue-200'
    }
  }

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    )
  }

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id))
  }

  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications

  const unreadCount = notifications.filter(n => !n.read).length

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
    
    if (diffInDays === 0) return "Aujourd'hui"
    if (diffInDays === 1) return "Hier"
    if (diffInDays < 7) return `Il y a ${diffInDays} jours`
    
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="mx-auto max-w-md lg:max-w-4xl px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Notifications</h1>
                <p className="text-sm text-gray-600">
                  {unreadCount > 0 ? `${unreadCount} non lue${unreadCount > 1 ? 's' : ''}` : 'Toutes lues'}
                </p>
              </div>
            </div>
            
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-sm text-orange-600 hover:text-orange-700 font-medium"
              >
                Tout marquer comme lu
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mx-auto max-w-md lg:max-w-4xl px-4 py-4">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'all'
                ? 'bg-orange-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Toutes ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'unread'
                ? 'bg-orange-500 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            Non lues ({unreadCount})
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-md lg:max-w-4xl px-4 pb-6">
        {filteredNotifications.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {filter === 'unread' ? 'Aucune notification non lue' : 'Aucune notification'}
            </h3>
            <p className="text-gray-600">
              {filter === 'unread' 
                ? 'Toutes vos notifications ont été lues.'
                : 'Vous n\'avez pas encore de notifications.'
              }
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`bg-white rounded-xl shadow-sm border-l-4 ${getBgColor(notification.type)} ${
                  !notification.read ? 'ring-2 ring-orange-100' : ''
                }`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="mt-1">
                        {getIcon(notification.type)}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900">
                            {notification.title}
                          </h3>
                          {!notification.read && (
                            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                          )}
                        </div>
                        
                        <p className="text-gray-700 mb-2">
                          {notification.message}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">
                            {formatDate(notification.date)}
                          </span>
                          
                          <div className="flex items-center gap-2">
                            {notification.action && (
                              <button
                                onClick={() => router.push(notification.action!.url)}
                                className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                              >
                                {notification.action.label}
                              </button>
                            )}
                            
                            {!notification.read && (
                              <button
                                onClick={() => markAsRead(notification.id)}
                                className="text-sm text-gray-500 hover:text-gray-700"
                              >
                                Marquer comme lu
                              </button>
                            )}
                            
                            <button
                              onClick={() => deleteNotification(notification.id)}
                              className="text-sm text-gray-400 hover:text-red-600"
                            >
                              Supprimer
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
