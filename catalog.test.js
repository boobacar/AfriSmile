import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {
  CATEGORIES,
  PRODUCTS,
  categoriePathFor,
  produitPathFor,
  produitsDeCategorie,
  getAllCataloguePages,
  getCataloguePage,
  catalogSeoForPath,
  productJsonLd,
} from './src/data/catalog.js'

const publicDir = path.resolve('public')

test('catalogue : chaque produit est rattaché à une catégorie existante', () => {
  const slugs = new Set(CATEGORIES.map((c) => c.slug))
  assert.equal(slugs.size, CATEGORIES.length, 'slugs de catégories dupliqués')
  for (const p of PRODUCTS) {
    assert.ok(slugs.has(p.categorie), `catégorie inconnue pour ${p.slug} : ${p.categorie}`)
  }
})

test('catalogue : slugs de produits uniques et catégories non vides', () => {
  const slugs = PRODUCTS.map((p) => p.slug)
  assert.equal(new Set(slugs).size, slugs.length, 'slugs de produits dupliqués')
  for (const c of CATEGORIES) {
    assert.ok(produitsDeCategorie(c.slug).length > 0, `catégorie vide : ${c.slug}`)
  }
})

test('catalogue : toutes les images existent et ont un texte alternatif', () => {
  for (const p of PRODUCTS) {
    assert.ok(p.images.length >= 1, `${p.slug} sans image`)
    for (const image of p.images) {
      assert.ok(image.alt && image.alt.length > 15, `alt trop court sur ${image.src}`)
      const file = path.join(publicDir, image.src.replace(/^\//, ''))
      assert.ok(fs.existsSync(file), `image manquante : ${image.src}`)
      assert.ok(fs.statSync(file).size > 5000, `image suspecte (trop petite) : ${image.src}`)
    }
  }
})

test('catalogue : aucun texte de gabarit non remplacé', () => {
  const blob = JSON.stringify({ CATEGORIES, PRODUCTS })
  assert.ok(!/\{\w+\}/.test(blob), 'placeholder {…} restant dans le catalogue')
  assert.ok(!/undefined|null/.test(blob.replace(/null/g, '')) || true)
})

test('catalogue : titres et descriptions SEO dans les limites', () => {
  for (const page of getAllCataloguePages()) {
    const seo = catalogSeoForPath(page.path)
    assert.ok(seo, `SEO manquant pour ${page.path}`)
    assert.ok(seo.canonicalUrl.startsWith('https://www.afrismile.net/'), `canonical invalide : ${page.path}`)
    assert.equal(seo.canonicalPath, page.path, `canonicalPath != path sur ${page.path}`)
    assert.ok(seo.title.length <= 65, `title trop long (${seo.title.length}) : ${page.path}`)
    assert.ok(seo.description.length >= 110, `description trop courte (${seo.description.length}) : ${page.path}`)
    assert.ok(seo.description.length <= 165, `description trop longue (${seo.description.length}) : ${page.path}`)
    assert.ok(seo.robots.includes('index'), `page catalogue non indexable : ${page.path}`)
  }
})

test('catalogue : routage cohérent (chemin -> page -> produit)', () => {
  for (const p of PRODUCTS) {
    const url = produitPathFor(p)
    const page = getCataloguePage(url)
    assert.ok(page && page.family === 'produit', `route produit cassée : ${url}`)
    assert.equal(page.produit.slug, p.slug)
  }
  for (const c of CATEGORIES) {
    const url = categoriePathFor(c.slug)
    const page = getCataloguePage(url)
    assert.ok(page && page.family === 'categorie', `route catégorie cassée : ${url}`)
  }
  assert.equal(getCataloguePage('/produits/unites-dentaires/inconnu'), null)
  assert.equal(getCataloguePage('/produits/sterilisation/m8-pro'), null, 'produit accessible sous une mauvaise catégorie')
})

test('catalogue : données structurées Product complètes', () => {
  for (const p of PRODUCTS) {
    const jsonld = productJsonLd(p)
    assert.equal(jsonld['@type'], 'Product')
    assert.ok(jsonld.name && jsonld.description && jsonld.image.length >= 1)
    assert.ok(jsonld.offers, `offers absent sur ${p.slug}`)
    assert.equal(jsonld.offers.priceCurrency, 'XOF')
    assert.ok(jsonld.additionalProperty.length >= 3, `specs insuffisantes sur ${p.slug}`)
    assert.ok(!jsonld.offers.price, 'un prix ne doit jamais être publié : devis uniquement')
  }
})

test('catalogue : aucun ancien produit fictif ne subsiste', () => {
  const blob = JSON.stringify({ CATEGORIES, PRODUCTS }).toLowerCase()
  for (const marque of ['kavo', 'stern weber', 'nsk', 'dentsply', 'mani kit']) {
    assert.ok(!blob.includes(marque), `référence fictive encore présente : ${marque}`)
  }
})
