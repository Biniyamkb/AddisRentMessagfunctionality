<script setup lang="ts">
import type { HTMLAttributes } from "vue";
// We import the Radix component and rename it to avoid conflicts
import { AvatarRoot as RadixAvatarRoot, type AvatarRootProps } from "radix-vue";
import { cn } from "@/lib/utils";

const props = defineProps<
  AvatarRootProps & { class?: HTMLAttributes["class"] }
>();
</script>

<template>
  <RadixAvatarRoot
    v-bind="props"
    :class="
      cn(
        'relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full',
        props.class
      )
    "
  >
    <slot />
  </RadixAvatarRoot>
</template>
