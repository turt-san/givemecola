<script lang="ts">
    import { deriveInfoFromOffer } from "#lib/helpers.ts";
    import type { Offer } from "limbda/avis";

    interface Props {
        offer: Offer;
    }

    const { offer }: Props = $props();
    const derivedInfo = deriveInfoFromOffer(offer);
</script>

<div class="post">
    <div
        class={[
            "store-logo",
            `${offer.branding.name.toLowerCase().split(" ").join("-")}`,
        ]}
    >
        <img src={offer.branding.logo} alt="" />
    </div>
    <div class="main-thumb">
        <button class="left-right-buttons left">Left</button>
        <div class="sub-thumb">
            <img id="main-image" src={offer.images.thumb} alt="" />
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-star preview-icon"
            >
                <path
                    d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
                />
            </svg>
        </div>
        <button class="left-right-buttons right">Right</button>
    </div>
    <p class="price-display">
        {`${offer.pricing.price.toFixed(2)} ${offer.pricing.currency}`}
    </p>
    <p class="price-per-piece-display">
        {`${derivedInfo.priceTable.perLiter.toFixed(2)} DKK / liter`}
    </p>
    <div class="expiry-container">
        <p>Expires at:</p>
        <p>{derivedInfo.expiresAt.toLocaleString()}</p>
        <br />
        <p>
            {`${derivedInfo.expiresAtTable.days.toFixed(0)} days and ${derivedInfo.expiresAtTable.hours.toFixed(2)} hours left`}
        </p>
    </div>
</div>
