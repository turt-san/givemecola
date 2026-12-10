import type { Offer } from 'limbda/avis'

export const dateToDaysAndHours = (millis: number) => {
    const totalHours = millis / 1000 / 60 / 60
    const hours = totalHours % 24
    const days = (totalHours - hours) / 24
    return { totalHours, hours, days }
}

export const deriveInfoFromOffer = (offer: Offer) => {
    const amountInSI = offer.quantity.pieces.to * offer.quantity.size.to * offer.quantity.unit.si.factor
    const priceTable = {
        // total cans * liter in can (normalized to SI)
        perLiter: offer.pricing.price / amountInSI,
    }
    const expiresAt = new Date(offer.run_till)
    const expiresAtTable = dateToDaysAndHours(expiresAt - Date.now())

    return { amountInSI, priceTable, expiresAt, expiresAtTable }
}
