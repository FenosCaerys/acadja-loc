"use client"

import { useState } from "react"
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@nextui-org/modal"
import { Button } from "@nextui-org/button"
import { Input } from "@nextui-org/input"
import { Select, SelectItem } from "@nextui-org/select"
import { toast } from "react-toastify"

interface SimpleAddAkadjaModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

const typeOptions = [
  { key: "Grand Acadja", label: "Grand Akadja" },
  { key: "Petit Acadja", label: "Petit Akadja" },
  { key: "Moyen Acadja", label: "Moyen Akadja" },
]

export default function SimpleAddAkadjaModal({ isOpen, onClose, onSuccess }: SimpleAddAkadjaModalProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    nom: "",
    type: "",
    commune: "So-Ava",
    village: "",
    superficie: "",
    proprietaire: "",
    agent: "",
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
      commune: "So-Ava",
      village: "",
      superficie: "",
      proprietaire: "",
      agent: "",
      latitude: "6.4",
      longitude: "2.4"
    })
  }

  const handleSubmit = async () => {
    // Validation des champs requis
    if (!formData.nom || !formData.type || !formData.superficie) {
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
      // Créer un polygone simple autour du point
      const offset = 0.0005 // Approximativement 50m
      const coordinates = [[
        [lng - offset, lat - offset],
        [lng + offset, lat - offset],
        [lng + offset, lat + offset],
        [lng - offset, lat + offset],
        [lng - offset, lat - offset]
      ]]

      // Créer le nouvel akadja
      const newAkadja = {
        type: "Feature",
        properties: {
          nom: formData.nom,
          type: formData.type,
          commune: formData.commune,
          village: formData.village || "Non renseigné",
          departement: "Atlantique",
          proprietaire: formData.proprietaire || "Non renseigné",
          agent: formData.agent || "Non renseigné",
          superficie: superficie * 10000, // Convertir hectares en m²
          autres: "",
          photos: "",
          date: new Date().toISOString().split('T')[0]
        },
        geometry: {
          type: "MultiPolygon",
          coordinates: [coordinates]
        }
      }

      // Appeler l'API
      const response = await fetch('/api/akadja-geo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newAkadja)
      })

      if (response.ok) {
        toast.success("Akadja ajouté avec succès !")
        resetForm()
        onClose()
        onSuccess()
      } else {
        const errorData = await response.json() as { error?: string }
        toast.error(errorData.error || "Erreur lors de l'ajout de l'akadja")
      }
    } catch (error) {
      console.error("Erreur lors de l'ajout:", error)
      toast.error("Erreur de connexion")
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
      size="lg"
      isDismissable={!loading}
      hideCloseButton={loading}
      classNames={{
        wrapper: "z-[9999]",
        backdrop: "z-[9998]"
      }}
    >
      <ModalContent>
        <ModalHeader>
          <h2 className="text-xl font-bold">Ajouter un nouvel Akadja</h2>
        </ModalHeader>
        
        <ModalBody className="gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Nom de l'Akadja"
              placeholder="Ex: Akadja Nord-Est"
              value={formData.nom}
              onValueChange={(value) => handleInputChange("nom", value)}
              isRequired
            />

            <Select
              label="Type d'Akadja"
              placeholder="Sélectionner le type"
              selectedKeys={formData.type ? [formData.type] : []}
              onSelectionChange={(keys) => handleInputChange("type", Array.from(keys)[0] as string)}
              isRequired
            >
              {typeOptions.map((option) => (
                <SelectItem key={option.key} value={option.key}>
                  {option.label}
                </SelectItem>
              ))}
            </Select>

            <Input
              label="Commune"
              value={formData.commune}
              onValueChange={(value) => handleInputChange("commune", value)}
              isRequired
            />

            <Input
              label="Village"
              placeholder="Ex: Ganvié"
              value={formData.village}
              onValueChange={(value) => handleInputChange("village", value)}
            />

            <Input
              label="Superficie (hectares)"
              placeholder="Ex: 0.5"
              value={formData.superficie}
              onValueChange={(value) => handleInputChange("superficie", value)}
              type="number"
              step="0.01"
              min="0"
              isRequired
              endContent={<span className="text-default-400 text-small">ha</span>}
            />

            <Input
              label="Propriétaire"
              placeholder="Nom du propriétaire"
              value={formData.proprietaire}
              onValueChange={(value) => handleInputChange("proprietaire", value)}
            />

            <Input
              label="Latitude"
              placeholder="Ex: 6.4"
              value={formData.latitude}
              onValueChange={(value) => handleInputChange("latitude", value)}
              type="number"
              step="0.000001"
            />

            <Input
              label="Longitude"
              placeholder="Ex: 2.4"
              value={formData.longitude}
              onValueChange={(value) => handleInputChange("longitude", value)}
              type="number"
              step="0.000001"
            />
          </div>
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
