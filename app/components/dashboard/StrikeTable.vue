<template>
  <div class="overflow-x-auto">
    <table class="min-w-full divide-y divide-gray-200">
      <thead class="bg-gray-50">
        <tr>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Strike
          </th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Location
          </th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Status
          </th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Duration
          </th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Participants
          </th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Impact
          </th>
          <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Actions
          </th>
        </tr>
      </thead>
      <tbody class="bg-white divide-y divide-gray-200">
        <tr v-for="strike in strikes" :key="strike.id" class="hover:bg-gray-50">
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="flex items-center">
              <div class="flex-shrink-0 h-10 w-10">
                <div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                  <svg class="h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                  </svg>
                </div>
              </div>
              <div class="ml-4">
                <div class="text-sm font-medium text-gray-900">
                  {{ strike.title }}
                </div>
                <div class="text-sm text-gray-500">
                  {{ strike.union }}
                </div>
              </div>
            </div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-sm text-gray-900">{{ strike.location }}</div>
            <div class="text-sm text-gray-500">{{ strike.region }}</div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span :class="statusClass(strike.status)" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full">
              {{ statusText(strike.status) }}
            </span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            {{ strike.duration }} days
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
            {{ formatNumber(strike.participants) }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span :class="impactClass(strike.impact)" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full">
              {{ strike.impact.toUpperCase() }}
            </span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
            <button
              @click="$emit('view-details', strike)"
              class="text-blue-600 hover:text-blue-900 mr-3"
            >
              View Details
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    
    <!-- Empty state -->
    <div v-if="strikes.length === 0" class="text-center py-12">
      <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
      </svg>
      <h3 class="mt-2 text-sm font-medium text-gray-900">No strikes found</h3>
      <p class="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria.</p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  strikes: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['view-details'])

const statusClass = (status) => {
  const classes = {
    active: 'bg-red-100 text-red-800',
    resolved: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const statusText = (status) => {
  const texts = {
    active: 'Active',
    resolved: 'Resolved',
    pending: 'Pending'
  }
  return texts[status] || status
}

const impactClass = (impact) => {
  const classes = {
    high: 'bg-red-100 text-red-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-green-100 text-green-800'
  }
  return classes[impact] || 'bg-gray-100 text-gray-800'
}

const formatNumber = (num) => {
  return new Intl.NumberFormat().format(num)
}
</script>
