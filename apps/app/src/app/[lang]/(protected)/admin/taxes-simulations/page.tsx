"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function TaxesSimulationsPage() {
  const [formData, setFormData] = useState({
    adresse: "Littoral",
    superficie: "200 - 500 m2",
    usage: "Résidentiel",
    statut: "Titre foncier",
  })

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  // Calcul de l'impôt basé sur les sélections - Système Gestion-Akadja
  const calculateTax = () => {
    let baseAmount = 75000 // Montant de base en FCFA

    // Multiplicateurs par département du Bénin
    const adresseMultipliers: { [key: string]: number } = {
      Littoral: 2.0,    // Cotonou - Centre économique
      Atlantique: 1.8,  // Ouidah, Allada - Zone côtière développée
      Ouémé: 1.6,       // Porto-Novo - Capitale administrative
      Mono: 1.4,        // Lokossa - Zone agricole et commerciale
      Couffo: 1.2,      // Aplahoué - Zone agricole
      Zou: 1.3,         // Abomey - Centre historique
      Collines: 1.1,    // Savalou - Zone de transition
      Borgou: 1.2,      // Parakou - Centre du nord
      Alibori: 1.0,     // Kandi - Zone périphérique nord
      Atacora: 1.0,     // Natitingou - Zone montagneuse
      Donga: 0.9,       // Djougou - Zone rurale
      Plateau: 1.1,     // Pobè - Zone frontalière
    }

    // Multiplicateurs par superficie
    const superficieMultipliers: { [key: string]: number } = {
      "0 - 200 m2": 0.8,      // Petites parcelles
      "200 - 500 m2": 1.0,    // Parcelles moyennes
      "500 - 800 m2": 1.3,    // Grandes parcelles
      "800 - 1200 m2": 1.6,   // Très grandes parcelles
      "1200+ m2": 2.0,        // Parcelles exceptionnelles
    }

    // Multiplicateurs par usage
    const usageMultipliers: { [key: string]: number } = {
      Résidentiel: 1.0,     // Usage de base
      Bâti: 1.4,           // Construction existante
      Commercial: 2.5,     // Usage commercial
      Industriel: 2.2,     // Usage industriel
      Agricole: 0.6,       // Usage agricole (réduit)
      "Terrain nu": 0.8,   // Terrain non construit
    }

    // Multiplicateurs par statut juridique
    const statutMultipliers: { [key: string]: number } = {
      "Titre foncier": 1.3,           // Propriété pleine
      "Certificat de propriété": 1.2,  // Propriété certifiée
      "Arrêté de concession": 1.0,     // Concession officielle
      "Permis d'habiter": 0.9,         // Permis temporaire
      "Occupation précaire": 0.7,      // Statut précaire
    }

    const total =
      baseAmount *
      (adresseMultipliers[formData.adresse] || 1) *
      (superficieMultipliers[formData.superficie] || 1) *
      (usageMultipliers[formData.usage] || 1) *
      (statutMultipliers[formData.statut] || 1)

    return Math.round(total)
  }

  const taxCards = [
    {
      title: "Règles de calcul par département",
      content:
        "Le système Gestion-Akadja applique des multiplicateurs selon les départements du Bénin : Littoral/Cotonou (x2.0) centre économique, Atlantique/Ouidah (x1.8), Ouémé/Porto-Novo (x1.6) capitale, Zou/Abomey (x1.3) centre historique, jusqu'aux zones rurales comme Donga/Djougou (x0.9).",
    },
    {
      title: "Superficie et taxation",
      content:
        "La superficie influence directement l'impôt : petites parcelles 0-200m² (x0.8), parcelles moyennes 200-500m² (x1.0), grandes parcelles 500-800m² (x1.3), très grandes 800-1200m² (x1.6), et exceptionnelles +1200m² (x2.0).",
    },
    {
      title: "Types d'usage des parcelles",
      content:
        "L'usage détermine le taux d'imposition : Résidentiel (x1.0) usage de base, Bâti (x1.4) construction existante, Commercial (x2.5) usage commercial, Industriel (x2.2), Agricole (x0.6) taux réduit, Terrain nu (x0.8) non construit.",
    },
    {
      title: "Statut juridique et impact fiscal",
      content:
        "Le statut juridique affecte l'impôt : Titre foncier (x1.3) propriété pleine, Certificat de propriété (x1.2), Arrêté de concession (x1.0), Permis d'habiter (x0.9), Occupation précaire (x0.7) statut le plus avantageux.",
    },
    {
      title: "Montant de base et devise",
      content:
        "Le calcul part d'un montant de base de 75 000 FCFA, auquel sont appliqués tous les multiplicateurs selon les critères de la parcelle. Cette base a été établie selon les standards économiques du Bénin.",
    },
    {
      title: "Méthode de calcul finale",
      content:
        "Formule : Impôt = 75 000 FCFA × Multiplicateur District × Multiplicateur Superficie × Multiplicateur Usage × Multiplicateur Statut. Le résultat est arrondi à l'entier le plus proche pour faciliter les paiements.",
    },
    {
      title: "Zones économiques spéciales",
      content:
        "Certaines zones bénéficient de traitements particuliers : le Littoral (Cotonou) concentrant les activités économiques a le taux le plus élevé, tandis que les zones rurales comme Donga et les zones périphériques bénéficient de taux préférentiels pour encourager le développement.",
    },
    {
      title: "Révision et actualisation",
      content:
        "Les multiplicateurs sont révisés annuellement selon l'évolution économique des départements béninois, l'inflation, et les politiques de développement urbain et rural. Les propriétaires sont informés 3 mois avant toute modification tarifaire.",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* Section Taxes */}
      <div>
        <h1 className="mb-6 text-3xl font-bold text-gray-900">Taxes</h1>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {taxCards.map((card, index) => (
            <div key={index} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="mb-3 font-semibold text-gray-900">{card.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600">{card.content}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Section Simulateur */}
      <div>
        <h1 className="mb-6 text-3xl font-bold text-gray-900">Simulateur</h1>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <div className="space-y-6">
            {/* Adresse */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Adresse</label>
              <div className="relative">
                <select
                  value={formData.adresse}
                  onChange={(e) => handleChange("adresse", e.target.value)}
                  className="w-full appearance-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 pr-10 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Littoral">Littoral (Cotonou)</option>
                  <option value="Atlantique">Atlantique (Ouidah)</option>
                  <option value="Ouémé">Ouémé (Porto-Novo)</option>
                  <option value="Mono">Mono (Lokossa)</option>
                  <option value="Couffo">Couffo (Aplahoué)</option>
                  <option value="Zou">Zou (Abomey)</option>
                  <option value="Collines">Collines (Savalou)</option>
                  <option value="Borgou">Borgou (Parakou)</option>
                  <option value="Alibori">Alibori (Kandi)</option>
                  <option value="Atacora">Atacora (Natitingou)</option>
                  <option value="Donga">Donga (Djougou)</option>
                  <option value="Plateau">Plateau (Pobè)</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
              </div>
            </div>

            {/* Superficie */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Superficie</label>
              <div className="relative">
                <select
                  value={formData.superficie}
                  onChange={(e) => handleChange("superficie", e.target.value)}
                  className="w-full appearance-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 pr-10 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-orange-500"
                >
                  <option value="0 - 200 m2">0 - 200 m2</option>
                  <option value="200 - 500 m2">200 - 500 m2</option>
                  <option value="500 - 800 m2">500 - 800 m2</option>
                  <option value="800 - 1200 m2">800 - 1200 m2</option>
                  <option value="1200+ m2">1200+ m2</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
              </div>
            </div>

            {/* Usage */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Usage</label>
              <div className="relative">
                <select
                  value={formData.usage}
                  onChange={(e) => handleChange("usage", e.target.value)}
                  className="w-full appearance-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 pr-10 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Résidentiel">Résidentiel</option>
                  <option value="Bâti">Bâti</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Industriel">Industriel</option>
                  <option value="Agricole">Agricole</option>
                  <option value="Terrain nu">Terrain nu</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
              </div>
            </div>

            {/* Statut juridique */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Statut juridique</label>
              <div className="relative">
                <select
                  value={formData.statut}
                  onChange={(e) => handleChange("statut", e.target.value)}
                  className="w-full appearance-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 pr-10 text-gray-900 focus:border-transparent focus:ring-2 focus:ring-orange-500"
                >
                  <option value="Titre foncier">Titre foncier</option>
                  <option value="Certificat de propriété">Certificat de propriété</option>
                  <option value="Arrêté de concession">Arrêté de concession</option>
                  <option value="Permis d'habiter">Permis d'habiter</option>
                  <option value="Occupation précaire">Occupation précaire</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
              </div>
            </div>

            {/* Résultat */}
            <div className="border-t border-gray-200 pt-6">
              <div className="flex items-center justify-between">
                <span className="text-lg font-medium text-gray-900">Impôt estimé :</span>
                <div className="text-right">
                  <span className="text-2xl font-bold text-blue-500">{calculateTax().toLocaleString()} XOF</span>
                  <p className="text-sm text-gray-500">/an</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
