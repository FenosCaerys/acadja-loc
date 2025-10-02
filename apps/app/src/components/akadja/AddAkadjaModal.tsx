"use client"

import { useState } from "react"
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@nextui-org/modal"
import { Button } from "@nextui-org/button"
import { Input } from "@nextui-org/input"
import { Select, SelectItem } from "@nextui-org/select"
import { Textarea } from "@nextui-org/input"
import { toast } from "react-toastify"
import { AkadjaGeoFeature } from "@/hooks/useAkadjaGeoData"

interface AddAkadjaModalProps {
  isOpen: boolean
  onClose: () => void
  onAkadjaAdded: (newAkadja: AkadjaGeoFeature) => void
}

const typeOptions = [
  { key: "Grand Acadja", label: "Grand Akadja" },
  { key: "Petit Acadja", label: "Petit Akadja" },
  { key: "Moyen Acadja", label: "Moyen Akadja" },
]

const communeOptions = [
  { key: "So-Ava", label: "So-Ava" },
  { key: "Abomey-Calavi", label: "Abomey-Calavi" },
  { key: "Cotonou", label: "Cotonou" },
]

const departementOptions = [
  { key: "Atlantique", label: "Atlantique" },
  { key: "Littoral", label: "Littoral" },
]

export default function AddAkadjaModal({ isOpen, onClose, onAkadjaAdded }: AddAkadjaModalProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    nom: "",
    type: "",
    commune: "",
    village: "",
    departement: "",
    proprietaire: "",
    agent: "",
    superficie: "",
    autres: "",
    photos: "",
    // Coordonnées par défaut (centre du lac Nokoué)
    latitude: "6.4",
    longitude: "2.4"
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const resetForm = () => {
    setFormData({
      nom: "",
      type: "",
      commune: "",
      village: "",
      departement: "",
      proprietaire: "",
      agent: "",
      superficie: "",
      autres: "",
      photos: "",
      latitude: "6.4",
      longitude: "2.4"
    })
  }

  const handleSubmit = async () => {
    // Validation des champs requis
    if (!formData.nom || !formData.type || !formData.commune || !formData.superficie) {
      toast.error("Veuillez remplir tous les champs obligatoires")
      return
    }

    const superficie = parseFloat(formData.superficie)
    if (isNaN(superficie) || superficie <= 0) {
      toast.error("La superficie doit être un nombre positif")
      return
    }

    const lat = parseFloat(formData.latitude)
    const lng = parseFloat(formData.longitude)
    if (isNaN(lat) || isNaN(lng)) {
      toast.error("Les coordonnées doivent être des nombres valides")
      return
    }

    setLoading(true)

    try {
      // Créer un polygone simple autour du point (carré de ~100m x 100m)
      const offset = 0.0005 // Approximativement 50m
      const coordinates = [[
        [lng - offset, lat - offset],
        [lng + offset, lat - offset],
        [lng + offset, lat + offset],
        [lng - offset, lat + offset],
        [lng - offset, lat - offset] // Fermer le polygone
      ]]

      // Créer le nouvel akadja au format GeoJSON
      const newAkadja: AkadjaGeoFeature = {
        type: "Feature",
        properties: {
          id: Date.now(), // ID temporaire basé sur le timestamp
          nom: formData.nom,
          type: formData.type,
          commune: formData.commune,
          village: formData.village || "Non renseigné",
          departement: formData.departement || "Atlantique",
          proprietaire: formData.proprietaire || "Non renseigné",
          agent: formData.agent || "Non renseigné",
          superficie: superficie * 10000, // Convertir hectares en m²
          autres: formData.autres || "",
          photos: formData.photos || "",
          date: new Date().toISOString().split('T')[0]
        },
        geometry: {
          type: "MultiPolygon",
          coordinates: [coordinates]
        }
      }

      // Appeler l'API pour ajouter l'akadja
      const response = await fetch('/api/akadja-geo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newAkadja)
      })

      if (response.ok) {
        const result = await response.json()
        toast.success("Akadja ajouté avec succès !")
        onAkadjaAdded(newAkadja)
        resetForm()
        onClose()
      } else {
        const errorData = await response.json() as { error?: string }
        toast.error(errorData.error || "Erreur lors de l'ajout de l'akadja")
      }
    } catch (error) {
      console.error("Erreur lors de l'ajout:", error)
      const errorMessage = error instanceof Error ? error.message : "Erreur de connexion"
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    if (!loading) {
      resetForm()
      onClose()
    }
  }

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={handleClose}
      size="2xl"
      scrollBehavior="inside"
      isDismissable={!loading}
      hideCloseButton={loading}
    >
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">
          <h2 className="text-xl font-bold">Ajouter un nouvel Akadja</h2>
          <p className="text-sm text-gray-600">Remplissez les informations de l'akadja</p>
        </ModalHeader>
        
        <ModalBody className="gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Nom */}
            <Input
              label="Nom de l'Akadja"
              placeholder="Ex: Akadja Nord-Est"
              value={formData.nom}
              onValueChange={(value) => handleInputChange("nom", value)}
              isRequired
              variant="bordered"
            />

            {/* Type */}
            <Select
              label="Type d'Akadja"
              placeholder="Sélectionner le type"
              selectedKeys={formData.type ? [formData.type] : []}
              onSelectionChange={(keys) => handleInputChange("type", Array.from(keys)[0] as string)}
              isRequired
              variant="bordered"
            >
              {typeOptions.map((option) => (
                <SelectItem key={option.key} value={option.key}>
                  {option.label}
                </SelectItem>
              ))}
            </Select>

            {/* Commune */}
            <Select
              label="Commune"
              placeholder="Sélectionner la commune"
              selectedKeys={formData.commune ? [formData.commune] : []}
              onSelectionChange={(keys) => handleInputChange("commune", Array.from(keys)[0] as string)}
              isRequired
              variant="bordered"
            >
              {communeOptions.map((option) => (
                <SelectItem key={option.key} value={option.key}>
                  {option.label}
                </SelectItem>
              ))}
            </Select>

            {/* Village */}
            <Input
              label="Village"
              placeholder="Ex: Ganvié"
              value={formData.village}
              onValueChange={(value) => handleInputChange("village", value)}
              variant="bordered"
            />

            {/* Département */}
            <Select
              label="Département"
              placeholder="Sélectionner le département"
              selectedKeys={formData.departement ? [formData.departement] : []}
              onSelectionChange={(keys) => handleInputChange("departement", Array.from(keys)[0] as string)}
              variant="bordered"
            >
              {departementOptions.map((option) => (
                <SelectItem key={option.key} value={option.key}>
                  {option.label}
                </SelectItem>
              ))}
            </Select>

            {/* Superficie */}
            <Input
              label="Superficie (hectares)"
              placeholder="Ex: 0.5"
              value={formData.superficie}
              onValueChange={(value) => handleInputChange("superficie", value)}
              type="number"
              step="0.01"
              min="0"
              isRequired
              variant="bordered"
              endContent={
                <div className="pointer-events-none flex items-center">
                  <span className="text-default-400 text-small">ha</span>
                </div>
              }
            />

            {/* Propriétaire */}
            <Input
              label="Propriétaire"
              placeholder="Nom du propriétaire"
              value={formData.proprietaire}
              onValueChange={(value) => handleInputChange("proprietaire", value)}
              variant="bordered"
            />

            {/* Agent responsable */}
            <Input
              label="Agent responsable"
              placeholder="Nom de l'agent"
              value={formData.agent}
              onValueChange={(value) => handleInputChange("agent", value)}
              variant="bordered"
            />

            {/* Coordonnées */}
            <Input
              label="Latitude"
              placeholder="Ex: 6.4"
              value={formData.latitude}
              onValueChange={(value) => handleInputChange("latitude", value)}
              type="number"
              step="0.000001"
              variant="bordered"
            />

            <Input
              label="Longitude"
              placeholder="Ex: 2.4"
              value={formData.longitude}
              onValueChange={(value) => handleInputChange("longitude", value)}
              type="number"
              step="0.000001"
              variant="bordered"
            />
          </div>

          {/* Informations supplémentaires */}
          <Textarea
            label="Informations supplémentaires"
            placeholder="Autres informations sur l'akadja..."
            value={formData.autres}
            onValueChange={(value) => handleInputChange("autres", value)}
            variant="bordered"
            minRows={2}
          />

          {/* Photos */}
          <Input
            label="Photos (URLs)"
            placeholder="URLs des photos séparées par des virgules"
            value={formData.photos}
            onValueChange={(value) => handleInputChange("photos", value)}
            variant="bordered"
          />
        </ModalBody>

        <ModalFooter>
          <Button 
            color="danger" 
            variant="light" 
            onPress={handleClose}
            isDisabled={loading}
          >
            Annuler
          </Button>
          <Button 
            color="primary" 
            onPress={handleSubmit}
            isLoading={loading}
          >
            {loading ? "Ajout en cours..." : "Ajouter l'Akadja"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
