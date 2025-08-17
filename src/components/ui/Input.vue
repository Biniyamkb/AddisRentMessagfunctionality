<script setup lang="ts">
import type { HTMLAttributes } from "vue";
import { useVModel } from "@vueuse/core";
import { cn } from "@/lib/utils";

// 1. Define the component's props. `modelValue` is the standard for v-model.
const props = defineProps<{
  class?: HTMLAttributes["class"];
  defaultValue?: string | number;
  modelValue?: string | number;
}>();

// 2. Define the event it can emit, which is necessary for v-model to work.
const emits = defineEmits<{
  (e: "update:modelValue", payload: string | number): void;
}>();

// 3. Use VueUse's `useVModel` to create a reactive binding.
// This makes the input work seamlessly with `v-model` in parent components.
const modelValue = useVModel(props, "modelValue", emits, {
  passive: true,
  defaultValue: props.defaultValue,
});
</script>

<template>
  <!-- 4. Bind the input's value to our v-model compatible ref. -->
  <input
    v-model="modelValue"
    :class="
      cn(
        'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        props.class
      )
    "
  />
</template>
