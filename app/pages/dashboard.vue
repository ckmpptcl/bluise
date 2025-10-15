<template>
  <section class="container mx-auto py-8">
    <h1 class="text-2xl font-bold mb-4">Substation Monitoring</h1>

    <div v-if="loading" class="mb-4">Loading data…</div>
    <div v-else>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div class="p-4 bg-white shadow rounded">
          <div class="text-gray-500">Total Substations</div>
          <div class="text-3xl font-semibold">{{ total }}</div>
        </div>
        <div class="p-4 bg-white shadow rounded">
          <div class="text-gray-500">Operational</div>
          <div class="text-3xl font-semibold text-green-600">{{ operational }}</div>
        </div>
        <div class="p-4 bg-white shadow rounded">
          <div class="text-gray-500">Down</div>
          <div class="text-3xl font-semibold text-red-600">{{ down }}</div>
        </div>
      </div>

      <SubstationMap :stations="stationsWithLatLng" :zoom="6" class="mb-6" />

      <div class="overflow-x-auto">
        <table class="min-w-full bg-white rounded shadow">
          <thead>
            <tr class="bg-gray-100 text-left">
              <th class="p-2">District</th>
              <th class="p-2">Substation</th>
              <th class="p-2">Status</th>
              <th class="p-2">Latitude</th>
              <th class="p-2">Longitude</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, idx) in stations" :key="idx" class="border-t">
              <td class="p-2">{{ row.district }}</td>
              <td class="p-2">{{ row.substation }}</td>
              <td :class="['p-2', row.status && row.status.toLowerCase().includes('down') ? 'text-red-600' : 'text-green-600']">
                {{ row.status }}
              </td>
              <td class="p-2">{{ row.lat }}</td>
              <td class="p-2">{{ row.lng }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue } from 'nuxt-property-decorator';
import SubstationMap from '@/components/SubstationMap.vue';

type Row = Record<string, any>;

@Component({ components: { SubstationMap } })
export default class DashboardPage extends Vue {
  loading = true;
  rows: Row[] = [];

  get stations() {
    // Normalize using the first row as header
    if (!this.rows.length) return [] as Row[];
    const [header, ...rest] = this.rows;
    const keys = header.map((h: string) => (h || '').toString().trim().toLowerCase());
    return rest.map((r: any[]) => {
      const obj: Row = {};
      r.forEach((v: any, i: number) => { obj[keys[i] || `col_${i}`] = v; });
      return obj;
    }) as Row[];
  }

  get stationsWithLatLng() {
    return this.stations.filter((r: Row) => r.lat && r.lng);
  }

  get total() { return this.stations.length; }
  get operational() { return this.stations.filter((s: Row) => (s.status || '').toLowerCase().includes('up')).length; }
  get down() { return this.stations.filter((s: Row) => (s.status || '').toLowerCase().includes('down')).length; }

  async mounted() {
    await this.fetchData();
  }

  async fetchData() {
    try {
      const res = await fetch(this.$config.sheets.readUrl);
      const data = await res.json();
      this.rows = data.values || [];
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(e);
    } finally {
      this.loading = false;
    }
  }
}
</script>

<style scoped>
.container { max-width: 1100px; }
</style>
