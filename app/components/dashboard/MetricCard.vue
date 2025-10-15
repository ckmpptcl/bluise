<template>
  <div class="bg-white rounded-lg shadow p-6">
    <div class="flex items-center">
      <div class="flex-shrink-0">
        <div :class="iconClasses">
          <component :is="iconComponent" class="h-6 w-6" />
        </div>
      </div>
      <div class="ml-5 w-0 flex-1">
        <dl>
          <dt class="text-sm font-medium text-gray-500 truncate">
            {{ title }}
          </dt>
          <dd class="flex items-baseline">
            <div class="text-2xl font-semibold text-gray-900">
              {{ value }}
            </div>
            <div :class="changeClasses" class="ml-2 flex items-baseline text-sm font-semibold">
              <component :is="changeIcon" class="self-center flex-shrink-0 h-4 w-4" />
              <span class="sr-only">{{ change.startsWith('+') ? 'Increased' : 'Decreased' }} by</span>
              {{ change }}
            </div>
          </dd>
        </dl>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  change: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  color: {
    type: String,
    required: true
  }
})

const iconComponent = computed(() => {
  const icons = {
    strike: 'StrikeIcon',
    activity: 'ActivityIcon',
    check: 'CheckIcon',
    clock: 'ClockIcon'
  }
  return icons[props.icon] || 'StrikeIcon'
})

const iconClasses = computed(() => {
  const colorMap = {
    red: 'bg-red-500',
    orange: 'bg-orange-500',
    green: 'bg-green-500',
    blue: 'bg-blue-500'
  }
  return `${colorMap[props.color]} rounded-md p-3`
})

const changeClasses = computed(() => {
  const isPositive = props.change.startsWith('+')
  return isPositive ? 'text-green-600' : 'text-red-600'
})

const changeIcon = computed(() => {
  const isPositive = props.change.startsWith('+')
  return isPositive ? 'ArrowUpIcon' : 'ArrowDownIcon'
})
</script>

<script>
// Inline icon components
const StrikeIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  `
}

const ActivityIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
    </svg>
  `
}

const CheckIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
    </svg>
  `
}

const ClockIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>
  `
}

const ArrowUpIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 14l3-3 3 3m0 0l3-3 3 3m-6-3v12"/>
    </svg>
  `
}

const ArrowDownIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 10l-3 3-3-3m0 0l-3 3-3-3m6 3V2"/>
    </svg>
  `
}

// Register components globally for this component
export default {
  components: {
    StrikeIcon,
    ActivityIcon,
    CheckIcon,
    ClockIcon,
    ArrowUpIcon,
    ArrowDownIcon
  }
}
</script>
