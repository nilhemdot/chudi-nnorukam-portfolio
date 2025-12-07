<script lang="ts">
    import type { PageData } from './$types';

    export let data: PageData;
    // The imported markdown module is a Svelte component
</script>

<svelte:component this={data.content} />
