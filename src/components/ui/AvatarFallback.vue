<script setup lang="ts">
import type { HTMLAttributes } from "vue";
// And rename the import here
import {
  AvatarFallback as RadixAvatarFallback,
  type AvatarFallbackProps,
} from "radix-vue";
import { cn } from "@/lib/utils";

const props = defineProps<
  AvatarFallbackProps & { class?: HTMLAttributes["class"] }
>();
</script>

<template>
  <RadixAvatarFallback
    :delay-ms="600"
    v-bind="props"
    :class="
      cn(
        'flex h-full w-full items-center justify-center rounded-full bg-muted',
        props.class
      )
    "
  >
    <slot />
  </RadixAvatarFallback>
</template>
