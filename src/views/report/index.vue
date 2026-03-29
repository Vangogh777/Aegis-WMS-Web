<template>
  <div class="page">
    <div class="page-header"><h2>数据报表</h2></div>
    
    <el-row :gutter="20">
      <el-col :xs="24" :lg="12">
        <div class="card">
          <div class="card-header"><span class="title">库区概览</span></div>
          <el-descriptions :column="2" border v-loading="loading">
            <el-descriptions-item label="仓房数量">{{ overview.binCount || 0 }}</el-descriptions-item>
            <el-descriptions-item label="货位数量">{{ overview.positionCount || 0 }}</el-descriptions-item>
            <el-descriptions-item label="总仓容">{{ overview.totalCapacity || 0 }} 吨</el-descriptions-item>
            <el-descriptions-item label="库存总量">{{ overview.totalStock || 0 }} 吨</el-descriptions-item>
            <el-descriptions-item label="库容使用率">{{ overview.usageRate || 0 }}%</el-descriptions-item>
            <el-descriptions-item label="空仓数量">{{ overview.emptyBinCount || 0 }}</el-descriptions-item>
          </el-descriptions>
        </div>
      </el-col>
      
      <el-col :xs="24" :lg="12">
        <div class="card">
          <div class="card-header"><span class="title">报警统计</span></div>
          <el-descriptions :column="2" border v-loading="loading">
            <el-descriptions-item label="总报警数">{{ alarmStats.totalAlarmCount || 0 }}</el-descriptions-item>
            <el-descriptions-item label="未处理">{{ alarmStats.pendingCount || 0 }}</el-descriptions-item>
            <el-descriptions-item label="已确认">{{ alarmStats.confirmedCount || 0 }}</el-descriptions-item>
            <el-descriptions-item label="已处理">{{ alarmStats.handledCount || 0 }}</el-descriptions-item>
          </el-descriptions>
        </div>
      </el-col>
    </el-row>
    
    <el-row :gutter="20">
      <el-col :xs="24" :lg="12">
        <div class="card">
          <div class="card-header"><span class="title">本月出入库统计</span></div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-statistic title="入库数量" :value="ioStats.monthlyInboundQuantity || 0" suffix="吨">
                <template #prefix><el-icon style="color: #67C23A"><Download /></el-icon></template>
              </el-statistic>
              <div style="margin-top: 8px; color: #909399; font-size: 14px">{{ ioStats.monthlyInboundCount || 0 }} 次</div>
            </el-col>
            <el-col :span="12">
              <el-statistic title="出库数量" :value="ioStats.monthlyOutboundQuantity || 0" suffix="吨">
                <template #prefix><el-icon style="color: #E6A23C"><Upload /></el-icon></template>
              </el-statistic>
              <div style="margin-top: 8px; color: #909399; font-size: 14px">{{ ioStats.monthlyOutboundCount || 0 }} 次</div>
            </el-col>
          </el-row>
        </div>
      </el-col>
      
      <el-col :xs="24" :lg="12">
        <div class="card">
          <div class="card-header"><span class="title">粮情汇总</span></div>
          <el-descriptions :column="2" border v-loading="loading">
            <el-descriptions-item label="已检测仓房">{{ grainSummary.detectedBins || 0 }} / {{ grainSummary.totalBins || 0 }}</el-descriptions-item>
            <el-descriptions-item label="平均粮温">{{ grainSummary.avgGrainTemp || '-' }} ℃</el-descriptions-item>
            <el-descriptions-item label="最高粮温">{{ grainSummary.maxGrainTemp || '-' }} ℃</el-descriptions-item>
            <el-descriptions-item label="最低粮温">{{ grainSummary.minGrainTemp || '-' }} ℃</el-descriptions-item>
            <el-descriptions-item label="平均仓内湿度">{{ grainSummary.avgInnerHumidity || '-' }} %</el-descriptions-item>
            <el-descriptions-item label="待处理报警">{{ grainSummary.pendingAlarmCount || 0 }}</el-descriptions-item>
          </el-descriptions>
        </div>
      </el-col>
    </el-row>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import request from '@/api/request'

const loading = ref(false)
const overview = ref<any>({})
const alarmStats = ref<any>({})
const ioStats = ref<any>({})
const grainSummary = ref<any>({})

const fetchData = async () => {
  loading.value = true
  try {
    const [ov, alarm, io, grain] = await Promise.all([
      request.get('/report/overview'),
      request.get('/report/alarm'),
      request.get('/report/inbound-outbound'),
      request.get('/report/grain-condition')
    ])
    overview.value = ov.data || {}
    alarmStats.value = alarm.data || {}
    ioStats.value = io.data || {}
    grainSummary.value = grain.data || {}
  } finally {
    loading.value = false
  }
}

onMounted(() => fetchData())
</script>
<style lang="scss" scoped>
.card { margin-bottom: 20px; }
</style>
