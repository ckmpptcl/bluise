<template>
  <div class="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
    <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
      <!-- Background overlay -->
      <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" @click="$emit('close')"></div>

      <!-- This element is to trick the browser into centering the modal contents. -->
      <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

      <!-- Modal panel -->
      <div class="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
        <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <div class="sm:flex sm:items-start">
            <div class="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
              <svg class="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
              </svg>
            </div>
            <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
              <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-title">
                {{ strike.title }}
              </h3>
              <div class="mt-2">
                <p class="text-sm text-gray-500">
                  {{ strike.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Strike Details -->
        <div class="bg-gray-50 px-4 py-5 sm:px-6">
          <dl class="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
            <div>
              <dt class="text-sm font-medium text-gray-500">Location</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ strike.location }}, {{ strike.region }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Status</dt>
              <dd class="mt-1">
                <span :class="statusClass(strike.status)" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full">
                  {{ statusText(strike.status) }}
                </span>
              </dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Start Date</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ formatDate(strike.startDate) }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">End Date</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ strike.endDate ? formatDate(strike.endDate) : 'Ongoing' }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Duration</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ strike.duration }} days</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Participants</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ formatNumber(strike.participants) }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Union</dt>
              <dd class="mt-1 text-sm text-gray-900">{{ strike.union }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500">Impact Level</dt>
              <dd class="mt-1">
                <span :class="impactClass(strike.impact)" class="inline-flex px-2 py-1 text-xs font-semibold rounded-full">
                  {{ strike.impact.toUpperCase() }}
                </span>
              </dd>
            </div>
          </dl>
        </div>
        
        <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
          <button
            type="button"
            @click="$emit('close')"
            class="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  strike: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['close'])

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

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const formatNumber = (num) => {
  return new Intl.NumberFormat().format(num)
}
</script>
