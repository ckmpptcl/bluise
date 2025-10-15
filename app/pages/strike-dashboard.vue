<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Strike Data Monitoring Dashboard</h1>
            <p class="mt-2 text-sm text-gray-600">Real-time monitoring and analysis of strike activities</p>
          </div>
          <div class="flex items-center space-x-4">
            <div class="text-sm text-gray-500">
              Last updated: {{ lastUpdated }}
            </div>
            <button 
              @click="refreshData"
              class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
              </svg>
              Refresh
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Key Metrics -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Strikes"
          :value="totalStrikes"
          :change="strikeChange"
          icon="strike"
          color="red"
        />
        <MetricCard
          title="Active Strikes"
          :value="activeStrikes"
          :change="activeChange"
          icon="activity"
          color="orange"
        />
        <MetricCard
          title="Resolved Today"
          :value="resolvedToday"
          :change="resolvedChange"
          icon="check"
          color="green"
        />
        <MetricCard
          title="Average Duration"
          :value="averageDuration"
          :change="durationChange"
          icon="clock"
          color="blue"
        />
      </div>

      <!-- Charts Row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Strikes Over Time</h3>
          <StrikeChart :data="strikeTimeSeries" />
        </div>
        <div class="bg-white rounded-lg shadow p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Strikes by Region</h3>
          <RegionChart :data="regionData" />
        </div>
      </div>

      <!-- Recent Strikes Table -->
      <div class="bg-white rounded-lg shadow">
        <div class="px-6 py-4 border-b border-gray-200">
          <div class="flex justify-between items-center">
            <h3 class="text-lg font-medium text-gray-900">Recent Strikes</h3>
            <div class="flex space-x-4">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search strikes..."
                class="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select
                v-model="statusFilter"
                class="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="resolved">Resolved</option>
                <option value="pending">Pending</option>
              </select>
              <select
                v-model="categoryFilter"
                class="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Categories</option>
                <option value="Transportation">Transportation</option>
                <option value="Education">Education</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Public Sector">Public Sector</option>
                <option value="Retail">Retail</option>
                <option value="Food Service">Food Service</option>
              </select>
            </div>
          </div>
        </div>
        <StrikeTable 
          :strikes="filteredStrikes" 
          @view-details="viewStrikeDetails"
        />
      </div>
    </div>

    <!-- Strike Details Modal -->
    <StrikeDetailsModal
      v-if="selectedStrike"
      :strike="selectedStrike"
      @close="selectedStrike = null"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import MetricCard from '~/components/dashboard/MetricCard.vue'
import StrikeChart from '~/components/dashboard/StrikeChart.vue'
import RegionChart from '~/components/dashboard/RegionChart.vue'
import StrikeTable from '~/components/dashboard/StrikeTable.vue'
import StrikeDetailsModal from '~/components/dashboard/StrikeDetailsModal.vue'
import strikesData from '~/data/strikes.json'

// Reactive data
const lastUpdated = ref('')
const searchQuery = ref('')
const statusFilter = ref('')
const categoryFilter = ref('')
const selectedStrike = ref(null)

// Load strikes data
const strikes = ref(strikesData)

// Computed properties
const totalStrikes = computed(() => strikes.value.length)
const activeStrikes = computed(() => strikes.value.filter(s => s.status === 'active').length)
const resolvedToday = computed(() => {
  const today = new Date().toISOString().split('T')[0]
  return strikes.value.filter(s => s.endDate === today).length
})
const averageDuration = computed(() => {
  const resolvedStrikes = strikes.value.filter(s => s.status === 'resolved')
  if (resolvedStrikes.length === 0) return '0 days'
  const totalDuration = resolvedStrikes.reduce((sum, s) => sum + s.duration, 0)
  return `${Math.round(totalDuration / resolvedStrikes.length)} days`
})

const strikeChange = computed(() => '+12%')
const activeChange = computed(() => '+3%')
const resolvedChange = computed(() => '+8%')
const durationChange = computed(() => '-2%')

const strikeTimeSeries = computed(() => {
  // Generate sample time series data
  const data = []
  for (let i = 30; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    data.push({
      date: date.toISOString().split('T')[0],
      strikes: Math.floor(Math.random() * 10) + 1
    })
  }
  return data
})

const regionData = computed(() => {
  const regions = {}
  strikes.value.forEach(strike => {
    regions[strike.region] = (regions[strike.region] || 0) + 1
  })
  return Object.entries(regions).map(([region, count]) => ({ region, count }))
})

const filteredStrikes = computed(() => {
  let filtered = strikes.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(strike => 
      strike.title.toLowerCase().includes(query) ||
      strike.location.toLowerCase().includes(query) ||
      strike.union.toLowerCase().includes(query) ||
      strike.description.toLowerCase().includes(query)
    )
  }

  if (statusFilter.value) {
    filtered = filtered.filter(strike => strike.status === statusFilter.value)
  }

  if (categoryFilter.value) {
    filtered = filtered.filter(strike => strike.category === categoryFilter.value)
  }

  return filtered
})

// Methods
const refreshData = () => {
  lastUpdated.value = new Date().toLocaleString()
  // In a real app, this would fetch fresh data from an API
}

const viewStrikeDetails = (strike) => {
  selectedStrike.value = strike
}

const updateLastUpdated = () => {
  lastUpdated.value = new Date().toLocaleString()
}

// Lifecycle
onMounted(() => {
  updateLastUpdated()
  // Set up auto-refresh every 30 seconds
  const interval = setInterval(updateLastUpdated, 30000)
  onUnmounted(() => clearInterval(interval))
})
</script>
