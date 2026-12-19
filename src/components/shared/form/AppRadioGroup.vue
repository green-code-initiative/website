<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

interface RadioItem {
  id: string;
  label: string;
}

const props = defineProps<{
  name: string;
  items: RadioItem[];
  modelValue: string;
  labelledby?: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const root = ref<HTMLElement>();
let form: HTMLFormElement | null | undefined;

// A native form reset restores the default radio state; re-sync with the model.
const syncChecked = () =>
  setTimeout(() => {
    root.value
      ?.querySelectorAll<HTMLInputElement>("input[type=radio]")
      .forEach((input) => (input.checked = input.value === props.modelValue));
  });

onMounted(() => {
  form = root.value?.closest("form");
  form?.addEventListener("reset", syncChecked);
});
onBeforeUnmount(() => form?.removeEventListener("reset", syncChecked));
</script>

<template>
  <div
    ref="root"
    class="radio-group"
    role="radiogroup"
    :aria-labelledby="labelledby"
  >
    <label
      v-for="item in items"
      :key="item.id"
      :for="`${name}-${item.id}`"
      :class="['radio', { active: modelValue === item.id }]"
    >
      <input
        :id="`${name}-${item.id}`"
        type="radio"
        class="visually-hidden"
        :name="name"
        :value="item.id"
        :checked="modelValue === item.id"
        @change="emit('update:modelValue', item.id)"
      />
      {{ item.label }}
    </label>
  </div>
</template>

<style scoped lang="scss">
.radio-group {
  display: flex;
  align-items: flex-start;
  padding: 0.25rem;
  gap: 0.25rem;
  background: hsl(var(--surface));
  border-radius: 0.5rem;
  width: fit-content;
}

.radio {
  position: relative;
  padding: 0.375rem 2rem;
  border-radius: 0.5rem;
  color: hsl(var(--text-neutral));
  cursor: pointer;
  flex: 1;
  font-size: 0.875rem;
  font-weight: 700;
  text-align: center;
  white-space: nowrap;

  &.active {
    background: hsl(var(--text-primary) / 0.12);
    color: hsl(var(--text-primary));
  }

  &:focus-within {
    outline: 2px solid hsl(var(--text-primary));
  }
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
