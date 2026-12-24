<template>
  <div class="jobs-api-element">
    <div ref="mount"></div>
    <p v-if="error" role="status">{{ error }}</p>
  </div>
</template>

<script>
import { boardId, mountBoard } from './board.mjs';

export default {
  props: { content: { type: Object, required: true } },
  data() { return { error: '' }; },
  computed: {
    id() { return boardId(this.content?.source, this.content?.boardUrl); },
    layout() { return this.content?.layout; },
  },
  watch: {
    id: 'refresh',
    layout: 'refresh',
  },
  mounted() { this.refresh(); },
  beforeUnmount() { this.disconnect?.(); },
  methods: {
    refresh() {
      this.disconnect?.();
      this.error = '';
      this.disconnect = mountBoard(this.$refs.mount, this.id, this.layout, message => { this.error = message; });
    },
  },
};
</script>

<style scoped>
.jobs-api-element { width: 100%; min-width: 0; }
.jobs-api-element p { padding: 1rem; font: 15px/1.5 system-ui, sans-serif; }
</style>
