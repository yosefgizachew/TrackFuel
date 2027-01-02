<script lang="ts">
  import type { ExerciseRecord } from '#lib/exercises/types';
  import { normalizeMediaUrl } from '#lib/media/index';
  import MuscleMap from './MuscleMap.svelte';

  interface Props {
    exercise: Pick<ExerciseRecord, 'media' | 'primary_muscle'>;
    size?: 'sm' | 'md';
  }

  let { exercise, size = 'md' }: Props = $props();

  let imageError = $state(false);

  const thumbUrl = $derived(
    normalizeMediaUrl(exercise.media?.[0]?.posterUrl ?? exercise.media?.[0]?.url) || null,
  );
  const boxClass = $derived(
    size === 'sm'
      ? 'h-10 w-10 rounded-lg'
      : 'h-11 w-11 rounded-xl',
  );
  const mapSize = $derived(size === 'sm' ? 32 : 34);

  $effect(() => {
    void thumbUrl;
    imageError = false;
  });
</script>

{#if thumbUrl && !imageError}
  <img
    src={thumbUrl}
    alt=""
    loading="lazy"
    onerror={() => (imageError = true)}
    class="{boxClass} bg-zinc-100 object-cover shrink-0 border border-[var(--border)]"
  />
{:else}
  <div
    class="{boxClass} bg-[var(--bg-elevated)] border border-[var(--border)] flex items-center justify-center shrink-0 overflow-hidden"
    aria-hidden="true"
  >
    <MuscleMap primary={exercise.primary_muscle} size={mapSize} />
  </div>
{/if}
