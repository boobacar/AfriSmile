#!/usr/bin/env python3
"""Ajoute la catégorie « Imagerie » (scanners intra-oraux + capteur RX) au catalogue.

Source : fiches fournisseur appledentalmed.com transmises par Moustapha Fall Dabia
(23/12/2026) — photos du site fournisseur, caractéristiques lues sur ces fiches.
"""
import json
from pathlib import Path

from PIL import Image

SRC = Path('/tmp/imagerie')
PUB = Path('/home/pi/AfriSmile/public/assets/produits')
CATALOG = Path('/home/pi/AfriSmile/src/data/catalog.js')

IMAGES = {
    'scanner-intra-oral-v5': [
        ('pl222312608-version5_0_intraoral_scanner.jpg', 'Scanner intra-oral Appledental version 5.0, vue de trois quarts'),
        ('pt222312609-version5_0_intraoral_scanner.jpg', 'Kit du scanner intra-oral version 5.0 : valise, embouts et câble'),
        ('pt222312608-version5_0_intraoral_scanner.jpg', 'Scanner intra-oral version 5.0 et son support'),
    ],
    'eco-scanner-02': [
        ('pl223405602-ai_intraoral_scanner_eco_scanner_02_high_accuracy_digital_dental_scanner.jpg', 'Scanner intra-oral Appledental AI Eco-Scanner 02 sur son socle'),
        ('pt223405601-ai_intraoral_scanner_eco_scanner_02_high_accuracy_digital_dental_scanner.jpg', 'Scanner AI Eco-Scanner 02, vue de profil'),
    ],
    'capteur-rx-size-2': [
        ('pl222319952-x_ray_sensor_size_2.jpg', 'Capteur à rayons X intra-oral taille 2 avec boîtier USB'),
        ('pt222319952-x_ray_sensor_size_2.jpg', 'Capteur radiologique intra-oral taille 2 et son câble'),
    ],
}

CONVERTED = {}
for slug, files in IMAGES.items():
    for n, (src_name, alt) in enumerate(files, start=1):
        target = PUB / f'img-{slug}-{n}.jpg'
        with Image.open(SRC / src_name) as im:
            im = im.convert('RGB')
            if max(im.size) > 1500:
                im.thumbnail((1500, 1500))
            im.save(target, 'JPEG', quality=86, optimize=True, progressive=True)
        CONVERTED.setdefault(slug, []).append((target.stem, alt))

img_js = lambda slug: '\n'.join(f"      img('{stem}', '{alt}')," for stem, alt in CONVERTED[slug])

CATEGORIE_JS = """  {
    slug: 'imagerie',
    nom: 'Imagerie',
    accroche: 'Scanners intra-oraux et capteurs radiologiques numériques.',
    description:
      'L’empreinte numérique et la radiologie intra-orale : deux scanners intra-oraux Appledental (version 5.0 et AI Eco-Scanner 02) et un capteur à rayons X taille 2. Le scanner remplace l’empreinte physique pour les couronnes, bridges, facettes, inlays et implants ; le capteur produit l’image radiographique directement sur l’ordinateur du cabinet.',
  },
"""

PRODUITS = [
    dict(
        slug='scanner-intra-oral-v5',
        nom='Scanner intra-oral Version 5.0', modele='Appledental — Version 5.0',
        accroche='Empreinte complète de l’arcade, rendu 3D en temps réel.',
        description=[
            'Le scanner intra-oral Version 5.0 est présenté par le fournisseur comme sa dernière génération d’empreinte numérique : numérisation continue de l’arcade sans interruption, assemblage automatique des images et rendu 3D en temps réel.',
            'La tête de numérisation est conçue pour un accès plus profond et limite la buée dans les zones humides. Les couleurs et les détails de texture sont restitués pour les cas de restauration, d’orthodontie et d’implantologie. Le kit est livré avec sa valise, ses embouts et son câble.',
        ],
        points=[
            'Numérisation de 5e génération',
            'Rendu 3D en temps réel, assemblage automatique',
            'Tête anti-buée, accès profond',
            'Export rapide, compatible CAO/FAO',
            'Valise, embouts et câble fournis',
        ],
        specs=[
            ('Marque', 'Appledental'),
            ('Modèle', 'Scanner intra-oral Version 5.0'),
            ('Technologie', 'Numérisation 5e génération'),
            ('Rendu', '3D en temps réel, assemblage automatique'),
            ('Compatibilité', 'Flux numériques CAO/FAO'),
            ('Applications', 'Couronnes, bridges, facettes, inlays et onlays, implants, orthodontie'),
        ],
        seo=('Scanner intra-oral Version 5.0 Appledental | AfriSmile',
             'Scanner intra-oral Appledental Version 5.0 : empreinte complète de l’arcade, rendu 3D en temps réel, compatible CAO/FAO. Devis pour cabinets dentaires.'),
    ),
    dict(
        slug='eco-scanner-02',
        nom='Scanner intra-oral AI Eco-Scanner 02', modele='APPLEDENTAL — Eco-Scanner 02',
        accroche='20 µm de précision, numérisation en 40 s, filtrage IA des tissus mous.',
        description=[
            'L’AI Eco-Scanner 02 numérise une arcade en 40 secondes avec une précision de 20 µm et une profondeur de scan de 23 mm. Un filtrage par intelligence artificielle retire les interférences des lèvres, de la langue et des tissus mous pendant le scan.',
            'Le calibrage est automatique et le contrôle de mouvement est intégré. La tête se branche en USB 3.0 ou Type-C, sans préchauffage, et l’embout de 20 × 17 mm est détachable pour l’entretien. Le scanner pèse 229 g.',
        ],
        points=[
            'Précision 20 µm, profondeur de scan 23 mm',
            'Numérisation en 40 s',
            'Filtrage IA des lèvres, de la langue et des tissus mous',
            'Calibrage automatique, contrôle de mouvement',
            'USB 3.0 et Type-C, câble détachable',
        ],
        specs=[
            ('Marque', 'APPLEDENTAL'),
            ('Modèle', 'Eco-Scanner 02'),
            ('Précision', '20 µm'),
            ('Profondeur de scan', '23 mm'),
            ('Vitesse', '40 s'),
            ('Dimensions', '264 × 37 × 46 mm'),
            ('Embout', '20 × 17 mm'),
            ('Poids', '229 g'),
            ('Interface', 'USB 3.0 + Type-C'),
            ('Alimentation', 'DC 12 V 2 A'),
        ],
        seo=('Scanner intra-oral AI Eco-Scanner 02 | AfriSmile',
             'Scanner intra-oral APPLEDENTAL AI Eco-Scanner 02 : précision 20 µm, scan en 40 s, filtrage IA et calibrage automatique. Devis pour cabinets dentaires.'),
    ),
    dict(
        slug='capteur-rx-size-2',
        nom='Capteur à rayons X taille 2', modele='Appledental — Size 2',
        accroche='La radiographie intra-orale transmise directement à l’ordinateur.',
        description=[
            'Capteur radiographique intra-oral au format taille 2, relié par câble USB à l’ordinateur du cabinet. L’image apparaît directement sur l’écran, sans développement ni numérisation de plaque.',
            'Le fournisseur le présente comme un capteur à comptage de photons, en conversion directe et sans scintillateur : résistant à l’humidité et aux chocs, pour une durée de vie allongée.',
        ],
        points=[
            'Format taille 2',
            'Comptage de photons, conversion directe',
            'Sans scintillateur',
            'Résistant à l’humidité et aux chocs',
            'Connexion USB',
        ],
        specs=[
            ('Type', 'Capteur radiographique intra-oral'),
            ('Taille', '2'),
            ('Technologie', 'Comptage de photons, conversion directe, sans scintillateur'),
            ('Connectique', 'USB'),
        ],
        seo=('Capteur à rayons X intra-oral taille 2 | AfriSmile',
             'Capteur radiographique intra-oral taille 2 à comptage de photons, connexion USB, image directe sur l’ordinateur du cabinet. Devis matériel dentaire.'),
    ),
]

def js_produit(p):
    desc = '\n'.join(f"      '{d}'," for d in p['description'])
    points = '\n'.join(f"      '{x}'," for x in p['points'])
    specs = '\n'.join(f"      {{ label: '{k}', value: '{v}' }}," for k, v in p['specs'])
    return f"""  {{
    slug: '{p['slug']}',
    categorie: 'imagerie',
    nom: '{p['nom']}',
    modele: '{p['modele']}',
    accroche: '{p['accroche']}',
    description: [
{desc}
    ],
    points: [
{points}
    ],
    specs: [
{specs}
    ],
    images: [
{img_js(p['slug'])}
    ],
    seo: {{
      title: '{p['seo'][0]}',
      description:
        '{p['seo'][1]}',
    }},
  }},
"""

source = CATALOG.read_text()
anchor = "]\n\nconst img ="
assert source.count(anchor) == 1
source = source.replace(anchor, CATEGORIE_JS + anchor, 1)

start = source.index('export const PRODUCTS = [')
end = source.index('\n]\n', start)
source = source[:end] + ''.join(js_produit(p) for p in PRODUITS) + source[end:]
CATALOG.write_text(source)

print(json.dumps({'produits_ajoutes': len(PRODUITS), 'images': sum(len(v) for v in CONVERTED.values())}, ensure_ascii=False))
