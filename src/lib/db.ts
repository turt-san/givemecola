import { type DBSchema, type IDBPDatabase, openDB } from 'idb'
import type { Offer } from 'limbda/avis'

interface DealsDB extends DBSchema {
    savedOffers: {
        key: string
        value: Offer
    }
}

let dbPromise: IDBPDatabase<DealsDB>

const getDB = async () => {
    if (!dbPromise) {
        dbPromise = await openDB('deals', 1, {
            upgrade(db) {
                db.createObjectStore('savedOffers', { keyPath: 'id', autoIncrement: false })
            },
        })
        return dbPromise
    } else {
        return dbPromise
    }
}

export const addOfferToDB = async (offer: Offer) => {
    const db = await getDB()
    const tx = db.transaction(['savedOffers'], 'readwrite')
    tx.objectStore('savedOffers').put(offer)
    await tx.done
}

export const removeOfferByID = async (id: string) => {
    const db = await getDB()
    const tx = db.transaction(['savedOffers'], 'readwrite')
    tx.objectStore('savedOffers').delete(id)
    await tx.done
}

export const removeOffer = async (offer: Offer) => {
    removeOfferByID(offer.id)
}

export const getAllOffers = async () => {
    const db = await getDB()
    const tx = db.transaction(['savedOffers'], 'readonly')
    return tx.objectStore('savedOffers').getAll()
}

export const getOfferByID = async (id: string) => {
    const db = await getDB()
    const tx = db.transaction(['savedOffers'], 'readonly')
    return tx.objectStore('savedOffers').get(id)
}

export const checkIfOfferExistsByID = async (id: string) => {
    const db = await getDB()
    const tx = db.transaction(['savedOffers'], 'readonly')
    if (await tx.objectStore('savedOffers').getKey(id)) {
        return true
    } else {
        return false
    }
}
