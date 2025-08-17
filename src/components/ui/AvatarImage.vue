<script setup lang="ts">
import type { HTMLAttributes } from "vue";
// We rename the import here as well
import {
  AvatarImage as RadixAvatarImage,
  type AvatarImageProps,
} from "radix-vue";
import { cn } from "@/lib/utils";

const props = defineProps<
  AvatarImageProps & { class?: HTMLAttributes["class"] }
>();
</script>

<template>
  <RadixAvatarImage
    v-bind="props"
    :class="cn('aspect-square h-full w-full', props.class)"
  />
</template>
