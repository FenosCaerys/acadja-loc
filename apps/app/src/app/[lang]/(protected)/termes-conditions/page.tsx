"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, FileText, Shield, Users, AlertCircle } from "lucide-react"

export default function TermesConditionsPage() {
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
              <h1 className="text-xl font-bold text-gray-900">Termes & Conditions</h1>
              <p className="text-sm text-gray-600">Conditions d'utilisation de Gestion-Akadja</p>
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
              <FileText className="h-6 w-6 text-blue-500" />
              <h2 className="text-2xl font-bold text-gray-900">Conditions Générales d'Utilisation</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>

          <div className="prose prose-gray max-w-none">
            
            {/* Section 1 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-orange-100 text-orange-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                Acceptation des Conditions
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                En accédant et en utilisant la plateforme Gestion-Akadja, vous acceptez d'être lié par ces conditions générales d'utilisation. 
                Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre service.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Ces conditions s'appliquent à tous les utilisateurs de la plateforme, qu'ils soient propriétaires fonciers, 
                administrateurs ou visiteurs du site.
              </p>
            </section>

            {/* Section 2 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-orange-100 text-orange-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                Description du Service
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Gestion-Akadja est une plateforme numérique de gestion des impôts fonciers qui permet aux propriétaires de :
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li>Enregistrer et gérer leurs parcelles</li>
                <li>Calculer automatiquement leurs impôts fonciers</li>
                <li>Effectuer des paiements en ligne sécurisés</li>
                <li>Consulter l'historique de leurs transactions</li>
                <li>Recevoir des notifications importantes</li>
              </ul>
            </section>

            {/* Section 3 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-orange-100 text-orange-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">3</span>
                Inscription et Compte Utilisateur
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Pour utiliser nos services, vous devez créer un compte en fournissant des informations exactes et complètes. 
                Vous êtes responsable de :
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li>La confidentialité de vos identifiants de connexion</li>
                <li>Toutes les activités effectuées sous votre compte</li>
                <li>La mise à jour de vos informations personnelles</li>
                <li>Nous signaler immédiatement tout usage non autorisé</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-orange-100 text-orange-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">4</span>
                Paiements et Facturation
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Les paiements effectués via la plateforme sont traités de manière sécurisée. En effectuant un paiement, vous acceptez que :
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li>Tous les montants sont exprimés en Francs CFA (XOF)</li>
                <li>Les paiements sont définitifs et non remboursables sauf erreur de notre part</li>
                <li>Vous disposez des fonds nécessaires au moment du paiement</li>
                <li>Des frais de traitement peuvent s'appliquer selon le moyen de paiement</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-orange-100 text-orange-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">5</span>
                Protection des Données
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Nous nous engageons à protéger vos données personnelles conformément à notre politique de confidentialité. 
                Vos informations sont utilisées uniquement pour :
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li>Fournir et améliorer nos services</li>
                <li>Traiter vos paiements d'impôts</li>
                <li>Vous envoyer des notifications importantes</li>
                <li>Respecter nos obligations légales</li>
              </ul>
            </section>

            {/* Section 6 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-orange-100 text-orange-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">6</span>
                Responsabilités et Limitations
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Gestion-Akadja s'efforce de fournir un service fiable, cependant :
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4 ml-4">
                <li>Nous ne garantissons pas l'absence d'interruptions de service</li>
                <li>Vous êtes responsable de la vérification de vos informations</li>
                <li>Notre responsabilité est limitée au montant des frais payés</li>
                <li>Nous ne sommes pas responsables des décisions fiscales gouvernementales</li>
              </ul>
            </section>

            {/* Section 7 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-orange-100 text-orange-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">7</span>
                Modification des Conditions
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications importantes 
                vous seront notifiées par email ou via la plateforme. L'utilisation continue du service après 
                modification constitue votre acceptation des nouvelles conditions.
              </p>
            </section>

            {/* Section 8 */}
            <section className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <span className="bg-orange-100 text-orange-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">8</span>
                Résiliation
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Vous pouvez fermer votre compte à tout moment en nous contactant. Nous nous réservons le droit 
                de suspendre ou fermer votre compte en cas de violation de ces conditions.
              </p>
            </section>

          </div>

          {/* Contact */}
          <div className="mt-12 p-6 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="h-5 w-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">Questions ou Préoccupations ?</h3>
            </div>
            <p className="text-gray-700 mb-4">
              Si vous avez des questions concernant ces conditions d'utilisation, n'hésitez pas à nous contacter :
            </p>
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>Email :</strong> support@Gestion-Akadja.ci</p>
              <p><strong>Téléphone :</strong> +225 XX XX XX XX XX</p>
              <p><strong>Adresse :</strong> Abidjan, Côte d'Ivoire</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
