import { ref, watchEffect } from 'vue'

/**
 * Small helper for loading data from the service layer.
 * Re-runs whenever reactive values read inside `fn` change (for example route params).
 */
export function useAsync(fn) {
  const data = ref(null)
  const loading = ref(true)
  const error = ref(null)

  watchEffect(async (onCleanup) => {
    let cancelled = false
    onCleanup(() => (cancelled = true))
    loading.value = true
    error.value = null
    try {
      const result = await fn()
      if (!cancelled) data.value = result
    } catch (e) {
      if (!cancelled) error.value = e
    } finally {
      if (!cancelled) loading.value = false
    }
  })

  return { data, loading, error }
}
