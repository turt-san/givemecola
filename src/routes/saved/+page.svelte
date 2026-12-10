<script lang="ts">
    import { getAllOffers } from "#lib/db.ts";
    import DealCard from "#lib/components/DealCard.svelte";

    const offers = getAllOffers();
</script>

{#await offers then trueOffers}
    <div class="saved-offers-container">
        {#each trueOffers as offer}
            <DealCard {offer} />
        {/each}
    </div>
{/await}

<style>
    .saved-offers-container {
        margin-inline: 1rem;
        width: 100%;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
    }
</style>
