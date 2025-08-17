<script setup lang="ts">
import { type HTMLAttributes, computed } from 'vue'
// We rename the imports to avoid naming conflicts with the component itself
import {
  SliderRoot as RadixSliderRoot,
  type SliderRootProps,
  SliderTrack as RadixSliderTrack,
  SliderRange as RadixSliderRange,
  SliderThumb as RadixSliderThumb,
} from 'radix-vue'
import { cn } from '@/lib/utils'

// 1. Define the props, which are passed to the RadixSliderRoot
const props = defineProps<SliderRootProps & { class?: HTMLAttributes['class'] }>()

// 2. Separate the 'class' prop so other props can be bound directly
const delegatedProps = computed(() => {
  const { class: _, ...delegated } = props
  return delegated
})
</script>

<template>
  <!-- 3. Use the renamed Radix components in the template -->
  <RadixSliderRoot
    v-bind="delegatedProps"
    :class="
      cn(
        'relative flex w-full touch-none select-none items-center',
        props.class,
      )
    "
  >
    <RadixSliderTrack
      class="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary"
    >
      <RadixSliderRange class="absolute h-full bg-primary" />
    </RadixSliderTrack>

    <!-- 
      radix-vue is smart. If you v-model an array with two values, 
      it will automatically render two thumbs. We only need to define one here.
    -->
    <RadixSliderThumb
      class="block h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
    />
  </RadixSliderRoot>
</template>