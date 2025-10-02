"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, Shield, Eye, Lock, Database, Users, Mail } from "lucide-react"

export default function PrivacyPolicyPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="mx-auto max-w-4xl px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Politique de Confidentialité</h1>
              <p className="text-sm text-gray-600">Protection de vos données personnelles</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm p-8">
          
          {/* Introduction */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-6 w-6 text-green-500" />
              <h2 className="text-2xl font-bold text-gray-900">Politique de Confidentialité</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
            <p className="text-gray-700 leading-relaxed mt-4">
              Chez Gestion-Akadja, nous accordons une importance primordiale à la protection de vos données personnelles. 
              Cette politique explique comment nous collectons, utilisons, stockons et protégeons vos informations.
            </p>
          </div>

          <div className="prose prose-gray max-w-none">
            
            {/* Section 1 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Database className="h-5 w-5 text-blue-500" />
                Informations que nous collectons
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Nous collectons les informations suivantes pour vous fournir nos services :
              </p>
              
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Informations personnelles :</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Nom, prénom et informations de contact</li>
                  <li>Adresse email et numéro de téléphone</li>
                  <li>Informations d'identification (NPI)</li>
                  <li>Données de connexion et mots de passe chiffrés</li>
                </ul>
              </div>

              <div className="bg-green-50 p-4 rounded-lg mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Informations sur les propriétés :</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Adresses et descriptions des parcelles</li>
                  <li>Informations cadastrales et légales</li>
                  <li>Évaluations et calculs d'impôts</li>
                  <li>Historique des paiements</li>
                </ul>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Données techniques :</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1 ml-4">
                  <li>Adresses IP et informations de navigation</li>
                  <li>Type de navigateur et système d'exploitation</li>
                  <li>Cookies et données de session</li>
                  <li>Logs d'activité et de sécurité</li>
                </ul>
              </div>
            </section>

            {/* Section 2 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Eye className="h-5 w-5 text-purple-500" />
                Comment nous utilisons vos informations
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Vos données sont utilisées exclusivement dans les buts suivants :
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li><strong>Gestion de votre compte :</strong> Création, authentification et maintenance</li>
                <li><strong>Calcul des impôts :</strong> Évaluation automatique basée sur vos propriétés</li>
                <li><strong>Traitement des paiements :</strong> Sécurisation et suivi des transactions</li>
                <li><strong>Communication :</strong> Notifications importantes et support client</li>
                <li><strong>Amélioration du service :</strong> Analyse anonymisée pour optimiser la plateforme</li>
                <li><strong>Conformité légale :</strong> Respect des obligations fiscales et réglementaires</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-500" />
                Partage de vos informations
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Nous ne vendons jamais vos données personnelles. Nous pouvons partager vos informations uniquement dans les cas suivants :
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li><strong>Autorités fiscales :</strong> Transmission obligatoire des données d'impôts</li>
                <li><strong>Prestataires de paiement :</strong> Traitement sécurisé des transactions</li>
                <li><strong>Partenaires techniques :</strong> Hébergement et maintenance (sous contrat strict)</li>
                <li><strong>Obligations légales :</strong> Réponse aux demandes judiciaires ou administratives</li>
              </ul>
              
              <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                <p className="text-red-800 font-medium">
                  ⚠️ Tous nos partenaires sont tenus par des accords de confidentialité stricts et ne peuvent utiliser vos données que pour les services convenus.
                </p>
              </div>
            </section>

            {/* Section 4 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Lock className="h-5 w-5 text-red-500" />
                Sécurité de vos données
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Nous mettons en place des mesures de sécurité robustes pour protéger vos informations :
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Chiffrement :</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• SSL/TLS pour toutes les communications</li>
                    <li>• Chiffrement des mots de passe</li>
                    <li>• Stockage sécurisé des données sensibles</li>
                  </ul>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Contrôles d'accès :</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Authentification multi-facteurs</li>
                    <li>• Accès limité aux employés autorisés</li>
                    <li>• Surveillance continue des accès</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 5 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">⚖️</span>
                Vos droits
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Conformément à la réglementation, vous disposez des droits suivants :
              </p>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <Eye className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-gray-900">Droit d'accès</h4>
                    <p className="text-sm text-gray-700">Consulter toutes les données que nous détenons sur vous</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <Database className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-gray-900">Droit de rectification</h4>
                    <p className="text-sm text-gray-700">Corriger ou mettre à jour vos informations personnelles</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                  <Lock className="h-5 w-5 text-red-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-gray-900">Droit à l'effacement</h4>
                    <p className="text-sm text-gray-700">Demander la suppression de vos données (sous conditions légales)</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
                  <Users className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-gray-900">Droit à la portabilité</h4>
                    <p className="text-sm text-gray-700">Récupérer vos données dans un format structuré</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Conservation des données</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Nous conservons vos données personnelles uniquement le temps nécessaire pour :
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li>Fournir nos services (durée du compte actif)</li>
                <li>Respecter nos obligations légales (généralement 10 ans pour les données fiscales)</li>
                <li>Résoudre les litiges éventuels (3 ans après fermeture du compte)</li>
              </ul>
            </section>

            {/* Section 7 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Cookies et technologies similaires</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Notre site utilise des cookies pour améliorer votre expérience :
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li><strong>Cookies essentiels :</strong> Nécessaires au fonctionnement du site</li>
                <li><strong>Cookies de préférence :</strong> Mémorisation de vos choix (langue, etc.)</li>
                <li><strong>Cookies analytiques :</strong> Amélioration de nos services (anonymisés)</li>
              </ul>
              <p className="text-sm text-gray-600">
                Vous pouvez gérer vos préférences de cookies dans les paramètres de votre navigateur.
              </p>
            </section>

          </div>

          {/* Contact */}
          <div className="mt-12 p-6 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
            <div className="flex items-center gap-3 mb-4">
              <Mail className="h-5 w-5 text-orange-600" />
              <h3 className="text-lg font-semibold text-gray-900">Contact - Délégué à la Protection des Données</h3>
            </div>
            <p className="text-gray-700 mb-4">
              Pour toute question concernant cette politique de confidentialité ou pour exercer vos droits :
            </p>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Email DPO :</strong> dpo@Gestion-Akadja.ci</p>
              <p><strong>Email Support :</strong> support@Gestion-Akadja.ci</p>
              <p><strong>Téléphone :</strong> +225 XX XX XX XX XX</p>
              <p><strong>Courrier :</strong> Gestion-Akadja - Service DPO, Abidjan, Côte d'Ivoire</p>
            </div>
            
            <div className="mt-4 p-3 bg-white rounded border-l-4 border-orange-500">
              <p className="text-sm text-gray-700">
                <strong>Délai de réponse :</strong> Nous nous engageons à répondre à vos demandes dans un délai maximum de 30 jours.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
