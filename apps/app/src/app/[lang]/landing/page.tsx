"use client"

import { useRouter } from "next/navigation"
import { ArrowRight, MapPin, Fish, Eye, Database, Shield, CheckCircle, Waves } from "lucide-react"

export default function LandingPage() {
  const router = useRouter()

  const features = [
    {
      icon: MapPin,
      title: "Cartographie Interactive",
      description: "Visualisez tous les akadja du lac sur une carte interactive avec leurs emplacements précis."
    },
    {
      icon: Fish,
      title: "Informations Détaillées",
      description: "Accédez aux caractéristiques complètes de chaque akadja : type, taille, profondeur, capacité."
    },
    {
      icon: Database,
      title: "Base de Données Centralisée",
      description: "Toutes les données des pièges à poisson regroupées dans une plateforme unique et accessible."
    },
    {
      icon: Shield,
      title: "Gestion Sécurisée",
      description: "Interface d'administration sécurisée pour gérer et mettre à jour les informations des akadja."
    }
  ]

  const benefits = [
    "Localisation GPS précise de tous les akadja",
    "Informations sur les propriétaires et contacts",
    "Suivi du statut (nouveau, ancien, actif, maintenance)",
    "Visualisation par zones du lac",
    "Interface moderne et intuitive",
    "Accès public aux données essentielles"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Header */}
      <header className="relative overflow-hidden bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600">
                <Waves className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  <span className="text-blue-600">Acadja</span>
                  <span className="text-cyan-600">loc</span>
                </h1>
                <p className="text-xs text-gray-500">Localisation des Akadja</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push("/fr/akadja")}
                className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                <Eye className="mr-2 h-4 w-4" />
                Voir la carte
              </button>
              <button
                onClick={() => router.push("/fr/auth")}
                className="inline-flex items-center rounded-lg border border-blue-600 px-4 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50"
              >
                Administration
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8 flex justify-center">
              <div className="rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 p-6">
                <Fish className="h-16 w-16 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Localisez les
              <span className="text-blue-600"> Akadja </span>
              du Lac
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
              <strong>Acadjaloc</strong> est la plateforme de référence pour localiser et gérer les akadja 
              (pièges à poisson) sur le lac. Visualisez leur emplacement, consultez leurs caractéristiques 
              et accédez aux informations des propriétaires en quelques clics.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <button
                onClick={() => router.push("/fr/akadja")}
                className="rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 px-8 py-3 text-base font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Explorer la carte
              </button>
              <button 
                onClick={() => router.push("/fr/auth")}
                className="text-base font-semibold leading-6 text-gray-900 transition-colors hover:text-blue-600"
              >
                Espace Admin <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Fonctionnalités Principales
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Découvrez les outils qui facilitent la localisation et la gestion des akadja
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2 xl:grid-cols-4">
              {features.map((feature) => (
                <div key={feature.title} className="flex flex-col">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                    <feature.icon className="h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                    {feature.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Pourquoi Choisir Acadjaloc ?
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Une solution complète pour la gestion et la localisation des akadja
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-x-3">
                  <CheckCircle className="h-6 w-6 flex-none text-blue-600" />
                  <span className="text-base leading-7 text-gray-600">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Acadjaloc en Chiffres
              </h2>
              <p className="mt-4 text-lg leading-8 text-gray-600">
                Une plateforme au service des pêcheurs et gestionnaires du lac
              </p>
            </div>
            <dl className="mt-16 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col bg-blue-600/5 p-8">
                <dt className="text-sm font-semibold leading-6 text-gray-600">Zones du Lac</dt>
                <dd className="order-first text-3xl font-bold tracking-tight text-blue-600">6</dd>
              </div>
              <div className="flex flex-col bg-blue-600/5 p-8">
                <dt className="text-sm font-semibold leading-6 text-gray-600">Akadja Référencés</dt>
                <dd className="order-first text-3xl font-bold tracking-tight text-blue-600">500+</dd>
              </div>
              <div className="flex flex-col bg-blue-600/5 p-8">
                <dt className="text-sm font-semibold leading-6 text-gray-600">Propriétaires</dt>
                <dd className="order-first text-3xl font-bold tracking-tight text-blue-600">200+</dd>
              </div>
              <div className="flex flex-col bg-blue-600/5 p-8">
                <dt className="text-sm font-semibold leading-6 text-gray-600">Précision GPS</dt>
                <dd className="order-first text-3xl font-bold tracking-tight text-blue-600">99%</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Découvrez les Akadja du Lac
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-100">
              Explorez la carte interactive et accédez aux informations détaillées sur tous les akadja 
              référencés. Une plateforme simple, moderne et accessible à tous.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <button
                onClick={() => router.push("/fr/akadja")}
                className="rounded-lg bg-white px-8 py-3 text-base font-semibold text-blue-600 shadow-lg transition-all hover:bg-gray-50 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Eye className="inline-block mr-2 h-5 w-5" />
                Voir la carte
              </button>
              <button
                onClick={() => router.push("/fr/auth")}
                className="text-base font-semibold leading-6 text-white transition-colors hover:text-blue-100"
              >
                Espace Admin <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600">
                <Waves className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold">
                <span className="text-blue-600">Acadja</span>
                <span className="text-cyan-600">loc</span>
              </span>
            </div>
            <p className="text-sm text-gray-500">
              © 2025 Acadjaloc. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
