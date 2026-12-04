import { IDBPDatabase, openDB } from 'idb'

let dbPromise: IDBPDatabase

const getDB = async () => {
    if (!dbPromise) {
        dbPromise = await openDB('deals', 1, {
            upgrade(db) {
                db.createObjectStore('savedOffers', { keyPath: id, autoIncrement: false })
            },
        })
        return dbPromise
    } else {
        return dbPromise
    }
}

const insertDeal = (deal) => {
    const db = getDB()
}
