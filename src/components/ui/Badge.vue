<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { Primitive, type PrimitiveProps } from "radix-vue";
import { type VariantProps, cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

// 1. The cva variants are defined, same as in React.
const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

// 2. We define the props, including the variant from cva.
type BadgeVariantProps = VariantProps<typeof badgeVariants>;

const props = defineProps<
  PrimitiveProps & {
    variant?: BadgeVariantProps["variant"];
    class?: HTMLAttributes["class"];
  }
>();
</script>

<template>
  <!-- 3. The <Primitive> component handles the `asChild` logic automatically. -->
  <Primitive
    :as-child="props.asChild"
    :class="cn(badgeVariants({ variant: props.variant }), props.class)"
  >
    <slot />
  </Primitive>
</template>
