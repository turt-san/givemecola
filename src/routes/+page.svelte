<script lang="ts">
    const routes = [
        {
            display: "Main",
            path: "/new",
        },
        {
            display: "Saved",
            path: "/saved",
        },
    ];
</script>

{#each routes as route}
    <a href={route.path}>{route.display}</a>
{/each}
