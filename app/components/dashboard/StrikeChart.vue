<template>
  <div class="h-64">
    <canvas ref="chartCanvas" class="w-full h-full"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  data: {
    type: Array,
    required: true
  }
})

const chartCanvas = ref(null)
let chart = null

const createChart = () => {
  if (!chartCanvas.value) return

  const ctx = chartCanvas.value.getContext('2d')
  
  // Simple line chart implementation
  const canvas = chartCanvas.value
  const width = canvas.width
  const height = canvas.height
  
  // Clear canvas
  ctx.clearRect(0, 0, width, height)
  
  // Set up chart area
  const padding = 40
  const chartWidth = width - (padding * 2)
  const chartHeight = height - (padding * 2)
  
  // Find max value for scaling
  const maxValue = Math.max(...props.data.map(d => d.strikes))
  const minValue = Math.min(...props.data.map(d => d.strikes))
  const valueRange = maxValue - minValue || 1
  
  // Draw axes
  ctx.strokeStyle = '#e5e7eb'
  ctx.lineWidth = 1
  
  // Y-axis
  ctx.beginPath()
  ctx.moveTo(padding, padding)
  ctx.lineTo(padding, height - padding)
  ctx.stroke()
  
  // X-axis
  ctx.beginPath()
  ctx.moveTo(padding, height - padding)
  ctx.lineTo(width - padding, height - padding)
  ctx.stroke()
  
  // Draw grid lines
  ctx.strokeStyle = '#f3f4f6'
  ctx.lineWidth = 0.5
  for (let i = 0; i <= 5; i++) {
    const y = padding + (chartHeight / 5) * i
    ctx.beginPath()
    ctx.moveTo(padding, y)
    ctx.lineTo(width - padding, y)
    ctx.stroke()
  }
  
  // Draw line
  ctx.strokeStyle = '#3b82f6'
  ctx.lineWidth = 2
  ctx.beginPath()
  
  props.data.forEach((point, index) => {
    const x = padding + (chartWidth / (props.data.length - 1)) * index
    const y = height - padding - ((point.strikes - minValue) / valueRange) * chartHeight
    
    if (index === 0) {
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
    }
  })
  
  ctx.stroke()
  
  // Draw points
  ctx.fillStyle = '#3b82f6'
  props.data.forEach((point, index) => {
    const x = padding + (chartWidth / (props.data.length - 1)) * index
    const y = height - padding - ((point.strikes - minValue) / valueRange) * chartHeight
    
    ctx.beginPath()
    ctx.arc(x, y, 4, 0, 2 * Math.PI)
    ctx.fill()
  })
  
  // Draw labels
  ctx.fillStyle = '#6b7280'
  ctx.font = '12px sans-serif'
  ctx.textAlign = 'center'
  
  // X-axis labels (dates)
  props.data.forEach((point, index) => {
    if (index % Math.ceil(props.data.length / 6) === 0) {
      const x = padding + (chartWidth / (props.data.length - 1)) * index
      const date = new Date(point.date)
      const label = `${date.getMonth() + 1}/${date.getDate()}`
      ctx.fillText(label, x, height - padding + 20)
    }
  })
  
  // Y-axis labels
  ctx.textAlign = 'right'
  for (let i = 0; i <= 5; i++) {
    const value = minValue + (valueRange / 5) * i
    const y = height - padding - (chartHeight / 5) * i
    ctx.fillText(Math.round(value).toString(), padding - 10, y + 4)
  }
}

onMounted(() => {
  createChart()
})

watch(() => props.data, () => {
  createChart()
}, { deep: true })
</script>
