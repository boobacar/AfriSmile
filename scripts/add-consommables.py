#!/usr/bin/env python3
"""Ajoute la catégorie « Consommables » au catalogue AfriSmile.

- convertit les 26 visuels fournisseur en JPEG web (max 1500 px) dans public/assets/produits
- insère les fiches produits dans src/data/catalog.js, avant la fermeture du tableau PRODUCTS
Les specs ne reprennent que ce qui est lisible sur les emballages/planches fournisseur.
"""
import json
import re
from pathlib import Path

from PIL import Image

SRC = Path('/home/pi/exports/Moustapha-2026-12-03/images')
PUB = Path('/home/pi/AfriSmile/public/assets/produits')
CATALOG = Path('/home/pi/AfriSmile/src/data/catalog.js')

# slug -> [(fichier source, texte alternatif)]
IMAGES = {
    'gel-mordancant': [('PHOSPHORIC ACID ETCHANT.png', 'Seringue de gel mordançant phosphorique Longly LL-Etch 35, 5 mL')],
    'barriere-gingivale': [('LC Gingival Barrive.jpg', 'Seringue de barrière gingivale photopolymérisable Longly')],
    'provisoires': [
        ('Temporary LC Resin.jpg', 'Seringue de résine provisoire photopolymérisable Temporary LC Resin'),
        ('temporary CL resin.jpg', 'Seringue de résine provisoire Temporary CL Resin Longly'),
        ('temporary filling material.jpg', 'Matériau de restauration provisoire en seringue et embouts'),
    ],
    'i-mta-sp': [
        ('SP.jpg', 'Boîte et seringue du ciment canalaire biocéramique i-MTA SP'),
        ('i-MTA SP.jpg', 'Ciment i-MTA SP en seringue prête à l’emploi'),
        ('SP-1g+2g.jpg', 'Conditionnements i-MTA SP en 1 g et 2 g'),
        ('i-MTA SP - boite, seringue, aiguilles.jpg', 'Coffret i-MTA SP avec seringue et aiguilles'),
    ],
    'i-mta-bp': [('i-MTA Bp.png', 'Flacon de ciment i-MTA Bp Longly pour obturation canalaire')],
    'obturation-permanente': [('Permanent Root Canal Filling.png', 'Pot de 15 g et flacon de 10 mL de pâte d’obturation canalaire permanente')],
    'hydroxyde-calcium': [
        ('Calcium Hydroxide Root Canal Disinfectant .png', 'Seringue d’hydroxyde de calcium canalaire Longly'),
        ('premixed calcium hydroxide paste with iodoform.jpg', 'Pâte d’hydroxyde de calcium prémélangée avec iodoforme'),
    ],
    'chlorhexidine': [('Chlorhexidine Gluconate Gel.jpg', 'Seringue de gel de chlorhexidine canalaire Longly')],
    'edta': [
        ('EDTA gel.jpg', 'Seringue de gel EDTA pour le nettoyage canalaire'),
        ('EDTA Root Canal Lubricating Gel.jpg', 'Gel EDTA de lubrification canalaire en seringue'),
    ],
    'revelateur-carie': [('Caries indicator.png', 'Flacon de révélateur de carie Longly avec applicateur')],
    'eviction-carie': [('Caries Remover.png', 'Seringue de gel d’éviction de la carie Caries Remover')],
    'sdf': [('SDF.jpg', 'Coffret de fluorure d’argent diamine 38 % avec applicateurs')],
    'antipulp': [
        ('Antipulp.jpg', 'Boîte de pâte de dévitalisation Antipulp en doses unitaires'),
        ('Antipulp(Quick-effect).jpg', 'Pâte de dévitalisation Antipulp version Quick-effect'),
    ],
    'desocclusol': [('Desocclusol.jpg', 'Flacon de solvant de désobturation Desocclusol')],
    'onguent-parodontal': [('Periodontal Ointment.png', 'Seringues d’onguent parodontal Longly et leur boîte')],
    'canule-aspiration': [
        ('saliva ejector.jpg', 'Canules d’aspiration jetables à embout recourbé'),
        ('Saliva Ejector.png', 'Canule d’aspiration jetable présentée sur fond blanc'),
        ('Saliva Ejector (2).png', 'Lot de canules d’aspiration jetables conditionnées en sachet'),
    ],
}

CONVERTED = {}
for slug, files in IMAGES.items():
    for n, (src_name, _alt) in enumerate(files, start=1):
        src = SRC / src_name
        target = PUB / f'cons-{slug}-{n}.jpg'
        with Image.open(src) as im:
            im = im.convert('RGB')
            if max(im.size) > 1500:
                im.thumbnail((1500, 1500))
            im.save(target, 'JPEG', quality=85, optimize=True, progressive=True)
        CONVERTED.setdefault(slug, []).append((target.stem, _alt, target.stat().st_size))

img_js = lambda slug: '\n'.join(f"      img('{stem}', '{alt}')," for stem, alt, _ in CONVERTED[slug])

PRODUITS = [
    dict(
        slug='gel-mordancant', nom='Gel mordançant à l’acide phosphorique', modele='LL-Etch 35 Gel',
        accroche='Le gel qui prépare l’émail avant chaque collage.',
        description=[
            'Le mordançage à l’acide phosphorique crée les micro-porosités qui font tenir un collage composite. Le gel s’applique sur l’émail — et sur la dentine selon la technique retenue — puis se rince avant l’application de l’adhésif.',
            'Nous livrons la référence LL-Etch 35 Gel en seringue de 5 mL, prête à l’emploi. Elle se conserve à température ambiante, à l’abri de la lumière.',
        ],
        points=['Référence LL-Etch 35 Gel', 'Seringue de 5 mL', 'Gel prêt à l’emploi', 'Rinçage à l’eau avant collage'],
        specs=[('Marque', 'Longly'), ('Référence', 'LL-Etch 35 Gel'), ('Conditionnement', '5 mL par seringue'), ('Famille', 'Collage')],
        seo=('Gel mordançant phosphorique LL-Etch 35 | AfriSmile',
             'Gel mordançant à l’acide phosphorique LL-Etch 35, seringue de 5 mL, pour préparer l’émail avant collage. Fourniture pour cabinets dentaires, sur devis.'),
    ),
    dict(
        slug='barriere-gingivale', nom='Barrière gingivale photopolymérisable', modele='LC Gingival Barrier',
        accroche='Isole la gencive du produit de blanchiment ou du composite.',
        description=[
            'La barrière gingivale est un gel que l’on applique sur la gencive avant un blanchiment au fauteuil ou un collage étendu, puis que l’on photopolymérise. Elle se retire ensuite d’un seul bloc.',
            'Elle empêche le produit actif d’atteindre le tissu gingival. La mise en place prend quelques secondes, à la seringue.',
        ],
        points=['Application à la seringue', 'Photopolymérisation rapide', 'Retrait d’un seul bloc', 'Blanchiment et collages étendus'],
        specs=[('Marque', 'Longly'), ('Type', 'Gel barrière photopolymérisable'), ('Famille', 'Collage et blanchiment'), ('Conditionnement', 'Communiqué sur devis')],
        seo=('Barrière gingivale photopolymérisable LC | AfriSmile',
             'Barrière gingivale photopolymérisable en seringue : protège la gencive pendant le blanchiment et les collages étendus. Pour cabinets dentaires, sur devis.'),
    ),
    dict(
        slug='provisoires', nom='Résines de restauration provisoire', modele='Temporary LC / CL',
        accroche='Des provisoires esthétiques en quelques minutes, sans laboratoire.',
        description=[
            'Résines de restauration provisoire en version photopolymérisable (LC) et en version CL, pour réaliser au fauteuil couronnes, bridges et inlays provisoires.',
            'Le matériau se sculpte, se photopolymérise puis se polit comme un composite. Le patient repart avec un provisoire fonctionnel le jour même, en attendant la pièce définitive.',
        ],
        points=['Couronnes, bridges et inlays provisoires', 'Versions LC et CL', 'Sculpture et polissage au fauteuil', 'Teintes communiquées sur devis'],
        specs=[('Marque', 'Longly'), ('Produits', 'Temporary LC Resin, Temporary CL Resin, Temporary Filling Material'), ('Usage', 'Prothèses provisoires au fauteuil'), ('Famille', 'Restauration')],
        seo=('Résine de restauration provisoire dentaire | AfriSmile',
             'Résines de restauration provisoire LC et CL pour couronnes, bridges et inlays réalisés au fauteuil. Matériel pour cabinets dentaires, sur devis.'),
    ),
    dict(
        slug='i-mta-sp', nom='Ciment canalaire biocéramique i-MTA SP', modele='i-MTA SP',
        accroche='Scellement canalaire biocéramique, seringue prête à l’emploi.',
        description=[
            'i-MTA SP est un ciment d’obturation canalaire biocéramique présenté en seringue prête à l’emploi, avec aiguilles. Il sert au scellement des canaux pendant le traitement endodontique.',
            'La seringue évite la préparation au fauteuil : le ciment se dépose directement dans le canal, puis les cônes sont mis en place.',
        ],
        points=['Ciment biocéramique prêt à l’emploi', 'Seringue et aiguilles fournies', 'Conditionnement 2 g par tube', 'Scellement canalaire'],
        specs=[('Marque', 'Longly'), ('Type', 'Ciment d’obturation canalaire biocéramique'), ('Conditionnement', '2 g/tube + aiguilles'), ('Famille', 'Endodontie')],
        seo=('Ciment canalaire biocéramique i-MTA SP | AfriSmile',
             'Ciment d’obturation canalaire biocéramique i-MTA SP en seringue prête à l’emploi avec aiguilles, 2 g par tube. Pour cabinets dentaires, sur devis.'),
    ),
    dict(
        slug='i-mta-bp', nom='Ciment i-MTA Bp', modele='i-MTA Bp',
        accroche='Le MTA en poudre, pour les cas qui demandent un matériau de choix.',
        description=[
            'i-MTA Bp est un ciment à base de MTA conditionné pour la préparation au fauteuil. Il s’utilise là où un matériau biocompatible est recherché pour l’obturation canalaire et les réparations.',
            'La pâte se prépare au moment du soin, avec la spatule et le support habituels, puis se met en place dans le canal ou sur la zone à traiter.',
        ],
        points=['Ciment à base de MTA', 'Préparation au fauteuil', 'Obturation et réparations', 'Marque Longly'],
        specs=[('Marque', 'Longly'), ('Type', 'Ciment MTA'), ('Famille', 'Endodontie'), ('Conditionnement', 'Communiqué sur devis')],
        seo=('Ciment MTA i-MTA Bp pour endodontie | AfriSmile',
             'Ciment i-MTA Bp à base de MTA, préparé au fauteuil pour l’obturation canalaire et les réparations. Matériel dentaire professionnel, devis sur demande.'),
    ),
    dict(
        slug='obturation-permanente', nom='Pâte d’obturation canalaire permanente', modele='Permanent Root Canal Filling',
        accroche='Obturation définitive du canal : poudre 15 g et liquide 10 mL.',
        description=[
            'Cette pâte d’obturation canalaire permanente se présente en pot de 15 g avec un flacon de liquide de 10 mL. Le mélange se prépare au moment du soin, puis s’introduit dans le canal avec le matériel habituel.',
            'Sa consistance laisse le temps de placer les cônes et de contrôler la longueur de travail avant la prise.',
        ],
        points=['Obturation canalaire permanente', 'Pot de 15 g et liquide de 10 mL', 'Préparation au moment du soin', 'Marque Longly'],
        specs=[('Marque', 'Longly'), ('Type', 'Pâte d’obturation canalaire'), ('Conditionnement', '15 g + 10 mL'), ('Famille', 'Endodontie')],
        seo=('Pâte d’obturation canalaire permanente 15 g | AfriSmile',
             'Pâte d’obturation canalaire permanente en pot de 15 g avec liquide de 10 mL, à préparer au moment du soin. Fourniture pour cabinets dentaires.'),
    ),
    dict(
        slug='hydroxyde-calcium', nom='Hydroxyde de calcium canalaire', modele='Calcium Hydroxide',
        accroche='Le pansement intracanalaire entre deux séances.',
        description=[
            'L’hydroxyde de calcium s’utilise comme pansement intracanalaire temporaire entre deux séances : il est déposé dans le canal nettoyé, puis retiré avant l’obturation définitive.',
            'Nous fournissons aussi la version prémélangée avec de l’iodoforme, pour les cas qui demandent cette association.',
        ],
        points=['Pansement intracanalaire', 'Version prémélangée avec iodoforme', 'Retrait avant obturation', 'Marque Longly'],
        specs=[('Marque', 'Longly'), ('Produits', 'Calcium Hydroxide Root Canal Disinfectant, pâte hydroxyde de calcium + iodoforme'), ('Usage', 'Pansement canalaire temporaire'), ('Famille', 'Endodontie')],
        seo=('Hydroxyde de calcium canalaire en seringue | AfriSmile',
             'Hydroxyde de calcium canalaire pour pansement temporaire, aussi disponible prémélangé avec iodoforme. Matériel d’endodontie pour cabinets, sur devis.'),
    ),
    dict(
        slug='chlorhexidine', nom='Gel de chlorhexidine canalaire', modele='Chlorhexidine Gluconate Gel',
        accroche='Désinfection du canal entre deux étapes du soin.',
        description=[
            'Gel de digluconate de chlorhexidine utilisé pour la désinfection canalaire pendant le traitement endodontique. Il s’applique dans le canal à la seringue ou sur la lime, puis se rince.',
            'Il complète l’irrigation habituelle, notamment dans les cas où le protocole prévoit un antiseptique supplémentaire.',
        ],
        points=['Désinfection canalaire', 'Application à la seringue', 'Rinçage après application', 'Marque Longly'],
        specs=[('Marque', 'Longly'), ('Type', 'Gel de digluconate de chlorhexidine'), ('Famille', 'Endodontie'), ('Conditionnement', 'Communiqué sur devis')],
        seo=('Gel de chlorhexidine canalaire Longly | AfriSmile',
             'Gel de chlorhexidine canalaire en seringue pour la désinfection du canal pendant le traitement endodontique. Fourniture pour cabinets dentaires.'),
    ),
    dict(
        slug='edta', nom='Gel EDTA de lubrification canalaire', modele='EDTA Gel',
        accroche='Élimine la boue dentinaire et facilite le passage des limes.',
        description=[
            'Le gel EDTA chélate les ions minéraux : il élimine la boue dentinaire laissée par l’instrumentation et lubrifie le canal. Il s’applique après une séquence de limes, puis se rince.',
            'Nous fournissons le gel EDTA et sa version lubrifiante, dédiée au passage des instruments.',
        ],
        points=['Élimination de la boue dentinaire', 'Lubrification du canal', 'Rinçage après application', 'Marque Longly'],
        specs=[('Marque', 'Longly'), ('Produits', 'EDTA Gel, EDTA Root Canal Lubricating Gel'), ('Usage', 'Nettoyage et lubrification canalaire'), ('Famille', 'Endodontie')],
        seo=('Gel EDTA canalaire : nettoyage et lubrification | AfriSmile',
             'Gel EDTA canalaire pour éliminer la boue dentinaire et lubrifier le canal, aussi disponible en version lubrifiante. Pour cabinets dentaires, sur devis.'),
    ),
    dict(
        slug='revelateur-carie', nom='Révélateur de carie', modele='Caries Indicator',
        accroche='Colore la dentine infectée pour ne retirer que le nécessaire.',
        description=[
            'Le révélateur de carie teinte la dentine infectée : le praticien voit où s’arrêter pendant l’éviction et préserve la dentine saine.',
            'Il s’applique sur la lésion avec un applicateur, puis la zone colorée est retirée à la fraise ou à la curette.',
        ],
        points=['Repérage de la dentine infectée', 'Éviction sélective', 'Application au fauteuil', 'Marque Longly'],
        specs=[('Marque', 'Longly'), ('Type', 'Révélateur de carie'), ('Usage', 'Éviction sélective'), ('Famille', 'Diagnostic')],
        seo=('Révélateur de carie dentaire Longly | AfriSmile',
             'Révélateur de carie qui colore la dentine infectée pour guider l’éviction sélective au fauteuil. Fourniture pour cabinets dentaires, devis sur demande.'),
    ),
    dict(
        slug='eviction-carie', nom='Gel d’éviction de la carie', modele='Caries Remover',
        accroche='Ramollit la dentine carieuse avant l’éviction.',
        description=[
            'Gel chimio-mécanique appliqué sur la lésion : il ramollit la dentine carieuse, que le praticien retire ensuite à la curette. La technique limite le recours à la fraise et préserve davantage de tissu sain.',
            'Le conditionnement est de type injection, pour un dépôt localisé sur la lésion.',
        ],
        points=['Éviction chimio-mécanique', 'Conditionnement injection', 'Application localisée', 'Marque Longly'],
        specs=[('Marque', 'Longly'), ('Type', 'Gel d’éviction de la carie'), ('Conditionnement', 'Type injection'), ('Famille', 'Restauration')],
        seo=('Gel d’éviction de la carie Caries Remover | AfriSmile',
             'Gel chimio-mécanique d’éviction de la carie, en conditionnement injection, pour retirer la dentine ramollie à la curette. Pour cabinets dentaires.'),
    ),
    dict(
        slug='sdf', nom='Fluorure d’argent diamine 38 % (SDF)', modele='Longly SDF 38 %',
        accroche='Arrête la carie là où le traitement conventionnel n’est pas possible.',
        description=[
            'Solution de fluorure d’argent diamine à 38 %, appliquée localement sur une lésion carieuse. Elle arrête la progression de la carie et réduit l’hypersensibilité dentinaire.',
            'Elle est utilisée quand le soin conventionnel n’est pas réalisable : dents temporaires, patients peu coopérants, zones difficiles d’accès. La solution colore la lésion — un point à expliquer au patient avant l’application.',
        ],
        points=['38 % de fluorure d’argent diamine', 'Arrêt de la progression carieuse', 'Réduction de l’hypersensibilité', 'Étui de 100 applicateurs'],
        specs=[('Marque', 'Longly'), ('Concentration', '38 % de fluorure d’argent diamine'), ('Applicateurs', '100 par étui'), ('Famille', 'Prévention')],
        seo=('Fluorure d’argent diamine 38 % (SDF) Longly | AfriSmile',
             'Solution de fluorure d’argent diamine à 38 % avec applicateurs, pour arrêter la carie et réduire l’hypersensibilité. Pour cabinets dentaires, sur devis.'),
    ),
    dict(
        slug='antipulp', nom='Pâte de dévitalisation Antipulp', modele='Antipulp / Quick-effect',
        accroche='Dévitalisation sans arsenic, en dose unitaire.',
        description=[
            'Antipulp est une pâte de dévitalisation sans arsenic, conditionnée en dose unitaire. Elle s’utilise chez l’enfant comme chez l’adulte, lorsqu’un traitement canalaire ne peut pas être réalisé immédiatement.',
            'La version Quick-effect est présentée pour une dévitalisation plus rapide. La pâte est colorée pour être repérée facilement au moment du retrait.',
        ],
        points=['Sans arsenic', 'Dose unitaire à usage unique', 'Enfant et adulte', 'Version Quick-effect disponible'],
        specs=[('Marque', 'Longly'), ('Type', 'Pâte de dévitalisation'), ('Arsenic', 'Sans arsenic'), ('Conditionnement', 'Dose unitaire')],
        seo=('Pâte de dévitalisation Antipulp sans arsenic | AfriSmile',
             'Pâte de dévitalisation Antipulp sans arsenic, en dose unitaire, pour enfant et adulte. Version Quick-effect disponible. Devis pour cabinets dentaires.'),
    ),
    dict(
        slug='desocclusol', nom='Solvant de désobturation Desocclusol', modele='Desocclusol',
        accroche='Ramollit le ciment et la gutta-percha pour reprendre un traitement.',
        description=[
            'Desocclusol est un solvant des ciments d’obturation canalaire à l’eugénol. Il ramollit le matériau en place — y compris les cônes de gutta-percha et la gutta chaude — pour permettre la reprise de traitement.',
            'Quelques gouttes dans le canal, le temps que le ciment ramollisse, puis le matériau se retire avec les instruments habituels.',
        ],
        points=['Reprise de traitement canalaire', 'Ciments à l’eugénol', 'Gutta-percha et gutta chaude', 'Flacon compte-gouttes'],
        specs=[('Marque', 'Longly'), ('Type', 'Solvant de ciment canalaire'), ('Usage', 'Désobturation'), ('Famille', 'Endodontie')],
        seo=('Desocclusol : solvant de désobturation canalaire | AfriSmile',
             'Desocclusol, solvant des ciments canalaires à l’eugénol et de la gutta-percha, pour la reprise de traitement. Fourniture pour cabinets, sur devis.'),
    ),
    dict(
        slug='onguent-parodontal', nom='Onguent parodontal', modele='Periodontal Ointment',
        accroche='Soin local des symptômes parodontaux, en seringue.',
        description=[
            'Onguent destiné au soin local des symptômes parodontaux : il s’applique dans le sillon gingival avec la seringue fournie, en complément du traitement parodontal.',
            'Le fournisseur le présente comme un produit qui aide à contrôler et prévenir les symptômes parodontaux. La composition exacte figure sur la fiche technique, communiquée avec le devis.',
        ],
        points=['Application dans le sillon gingival', 'Seringues prêtes à l’emploi', 'En complément du traitement parodontal', 'Marque Longly'],
        specs=[('Marque', 'Longly'), ('Type', 'Onguent parodontal'), ('Conditionnement', 'Seringues'), ('Famille', 'Parodontie')],
        seo=('Onguent parodontal en seringue Longly | AfriSmile',
             'Onguent parodontal en seringue pour le soin local des symptômes gingivaux, en complément du traitement parodontal. Pour cabinets dentaires, sur devis.'),
    ),
    dict(
        slug='canule-aspiration', nom='Canule d’aspiration jetable', modele='Saliva Ejector',
        accroche='L’aspiration souple qui reste en place pendant le soin.',
        description=[
            'Canule d’aspiration souple à embout recourbé, utilisée pour évacuer la salive et l’eau de refroidissement pendant les soins. Elle se cale au coin de la bouche et tient sans être maintenue.',
            'Conditionnée en sachets, à usage unique.',
        ],
        points=['Embout souple recourbé', 'Maintien sans intervention', 'Usage unique', 'Conditionnement en sachets'],
        specs=[('Type', 'Canule d’aspiration'), ('Usage', 'Évacuation de la salive pendant les soins'), ('Conditionnement', 'Sachets, usage unique')],
        seo=('Canule d’aspiration jetable (saliva ejector) | AfriSmile',
             'Canule d’aspiration jetable à embout recourbé pour évacuer salive et eau de refroidissement pendant les soins. Consommable pour cabinets dentaires.'),
    ),
]

CATEGORIE_JS = """  {
    slug: 'consommables',
    nom: 'Consommables',
    accroche: 'Collage, endodontie, prévention : les produits consommés au quotidien.',
    description:
      'L’essentiel du plateau technique : gels de mordançage et barrières gingivales, résines provisoires, ciments et pâtes canalaires, solvants de désobturation, révélateurs de carie, fluorure d’argent diamine, pâtes de dévitalisation et canules d’aspiration. Tous de la marque Longly, dans les conditionnements du fournisseur.',
  },
"""

def js_produit(p):
    desc = '\n'.join(f"      '{d}'," for d in p['description'])
    points = '\n'.join(f"      '{x}'," for x in p['points'])
    specs = '\n'.join(f"      {{ label: '{k}', value: '{v}' }}," for k, v in p['specs'])
    return f"""  {{
    slug: '{p['slug']}',
    categorie: 'consommables',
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
# 1) catégorie
anchor = "]\n\nconst img ="
assert source.count(anchor) == 1
source = source.replace(anchor, CATEGORIE_JS + anchor, 1)

# 2) produits : avant la fermeture du tableau PRODUCTS (dernière occurrence de "\n]\n" après PRODUCTS)
start = source.index('export const PRODUCTS = [')
end = source.index('\n]\n', start)
bloc = ''.join(js_produit(p) for p in PRODUITS)
source = source[:end] + bloc + source[end:]
CATALOG.write_text(source)

print(json.dumps({
    'produits_ajoutes': len(PRODUITS),
    'images_converties': sum(len(v) for v in CONVERTED.values()),
    'poids_moyen_ko': round(sum(s for v in CONVERTED.values() for _, _, s in v) / sum(len(v) for v in CONVERTED.values()) / 1024, 1),
}, ensure_ascii=False))
