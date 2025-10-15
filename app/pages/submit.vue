<template>
  <section class="container mx-auto py-8">
    <h1 class="text-2xl font-bold mb-4">Submit Substation Status</h1>

    <form class="grid grid-cols-1 md:grid-cols-2 gap-4" @submit.prevent="submit">
      <div>
        <label class="block text-sm mb-1">District</label>
        <input v-model="form.district" class="w-full border rounded p-2" placeholder="District" required />
      </div>
      <div>
        <label class="block text-sm mb-1">Substation</label>
        <input v-model="form.substation" class="w-full border rounded p-2" placeholder="Substation" required />
      </div>
      <div>
        <label class="block text-sm mb-1">Status</label>
        <select v-model="form.status" class="w-full border rounded p-2" required>
          <option value="Up">Up</option>
          <option value="Down">Down</option>
          <option value="Maintenance">Maintenance</option>
        </select>
      </div>
      <div>
        <label class="block text-sm mb-1">Latitude</label>
        <input v-model.number="form.lat" type="number" step="any" class="w-full border rounded p-2" placeholder="e.g. 24.8607" />
      </div>
      <div>
        <label class="block text-sm mb-1">Longitude</label>
        <input v-model.number="form.lng" type="number" step="any" class="w-full border rounded p-2" placeholder="e.g. 67.0011" />
      </div>
      <div class="md:col-span-2">
        <label class="block text-sm mb-1">Notes</label>
        <textarea v-model="form.notes" class="w-full border rounded p-2" rows="3" placeholder="Optional notes"></textarea>
      </div>
      <div class="md:col-span-2 flex items-center gap-2">
        <button :disabled="submitting" class="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50">
          {{ submitting ? 'Submitting…' : 'Submit' }}
        </button>
        <p v-if="message" class="text-sm" :class="messageType === 'error' ? 'text-red-600' : 'text-green-600'">{{ message }}</p>
      </div>
    </form>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator';

@Component
export default class SubmitPage extends Vue {
  submitting = false;
  message = '';
  messageType: 'success' | 'error' | '' = '';

  form = {
    district: '',
    substation: '',
    status: 'Up',
    lat: undefined as number | undefined,
    lng: undefined as number | undefined,
    notes: '',
  };

  async submit() {
    this.submitting = true;
    this.message = '';

    try {
      const res = await fetch(this.$config.sheets.appendUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(this.form),
      });
      if (!res.ok) throw new Error(await res.text());
      this.message = 'Submitted successfully!';
      this.messageType = 'success';
      this.form.substation = '';
      this.form.notes = '';
    } catch (e: any) {
      this.message = e.message || 'Failed to submit';
      this.messageType = 'error';
    } finally {
      this.submitting = false;
    }
  }
}
</script>

<style scoped>
.container { max-width: 700px; }
</style>
