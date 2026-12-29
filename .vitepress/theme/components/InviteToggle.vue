<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
    pid: string,
    invite: boolean,
    strict?: boolean,
    globalToggle?: boolean;
    oauth?: boolean;
}>();

const emit = defineEmits<{
    toggle: [boolean]
}>();

const toggle = (value: boolean) => {
    if (isDisabled.value) {
        return;
    }
    emit('toggle', value);
};

const isDisabled = computed(() => props.strict || (props.pid !== 'administrator' && props.globalToggle));
</script>

<template>
    <div>
        <input type="checkbox" :checked="invite" @change="() => toggle(!invite)" :disabled="isDisabled" />
        <label @click="() => toggle(!invite)" :class="oauth ? 'color-oauth' : ''"><slot></slot></label>
    </div>
</template>

<style scoped>
label {
    margin-left: 0.2rem;
    cursor: pointer;
}
</style>
