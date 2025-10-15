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

const colors = [
  '#3b82f6', // blue
  '#ef4444', // red
  '#10b981', // green
  '#f59e0b', // yellow
  '#8b5cf6', // purple
  '#06b6d4', // cyan
  '#84cc16', // lime
  '#f97316'  // orange
]

const createChart = () => {
  if (!chartCanvas.value || !props.data.length) return

  const ctx = chartCanvas.value.getContext('2d')
  const canvas = chartCanvas.value
  const width = canvas.width
  const height = canvas.height
  
  // Clear canvas
  ctx.clearRect(0, 0, width, height)
  
  // Calculate total for percentages
  const total = props.data.reduce((sum, item) => sum + item.count, 0)
  
  // Set up chart area
  const centerX = width / 2
  const centerY = height / 2
  const radius = Math.min(width, height) / 2 - 40
  
  let currentAngle = 0
  
  // Draw pie slices
  props.data.forEach((item, index) => {
    const sliceAngle = (item.count / total) * 2 * Math.PI
    
    // Draw slice
    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle)
    ctx.closePath()
    ctx.fillStyle = colors[index % colors.length]
    ctx.fill()
    
    // Draw slice border
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 2
    ctx.stroke()
    
    // Draw label
    const labelAngle = currentAngle + sliceAngle / 2
    const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7)
    const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7)
    
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 12px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(item.count.toString(), labelX, labelY)
    
    currentAngle += sliceAngle
  })
  
  // Draw legend
  const legendX = width - 120
  const legendY = 20
  const legendItemHeight = 20
  
  props.data.forEach((item, index) => {
    const y = legendY + index * legendItemHeight
    
    // Color box
    ctx.fillStyle = colors[index % colors.length]
    ctx.fillRect(legendX, y, 12, 12)
    
    // Label
    ctx.fillStyle = '#374151'
    ctx.font = '12px sans-serif'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'top'
    ctx.fillText(item.region, legendX + 16, y + 2)
    
    // Count
    ctx.fillStyle = '#6b7280'
    ctx.fillText(`(${item.count})`, legendX + 16, y + 14)
  })
}

onMounted(() => {
  createChart()
})

watch(() => props.data, () => {
  createChart()
}, { deep: true })
</script>
