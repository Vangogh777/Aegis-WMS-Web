<template>
  <div class="dashboard">
    <div class="page-header">
      <h2>首页概览</h2>
      <p class="subtitle">欢迎使用神盾仓储管理系统</p>
    </div>
    
    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stat-row">
      <el-col :xs="24" :sm="12" :md="6">
        <div class="stat-card">
          <div class="stat-value">{{ overview.binCount || 0 }}</div>
          <div class="stat-label">仓房数量</div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <div class="stat-card success">
          <div class="stat-value">{{ overview.totalStock || '0' }}</div>
          <div class="stat-label">库存总量(吨)</div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <div class="stat-card warning">
          <div class="stat-value">{{ overview.usageRate || '0' }}%</div>
          <div class="stat-label">库容使用率</div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="6">
        <div class="stat-card danger">
          <div class="stat-value">{{ grainSummary.pendingAlarmCount || 0 }}</div>
          <div class="stat-label">待处理报警</div>
        </div>
      </el-col>
    </el-row>
    
    <!-- 粮情汇总 -->
    <el-row :gutter="20">
      <el-col :xs="24" :lg="12">
        <div class="card">
          <div class="card-header">
            <span class="title">粮情概览</span>
            <el-button text type="primary" @click="$router.push('/graincondition/record')">
              查看详情
            </el-button>
          </div>
          <el-descriptions :column="2" border>
            <el-descriptions-item label="平均粮温">{{ grainSummary.avgGrainTemp || '-' }}℃</el-descriptions-item>
            <el-descriptions-item label="最高粮温">{{ grainSummary.maxGrainTemp || '-' }}℃</el-descriptions-item>
            <el-descriptions-item label="最低粮温">{{ grainSummary.minGrainTemp || '-' }}℃</el-descriptions-item>
            <el-descriptions-item label="平均仓内湿度">{{ grainSummary.avgInnerHumidity || '-' }}%</el-descriptions-item>
          </el-descriptions>
        </div>
      </el-col>
      
      <el-col :xs="24" :lg="12">
        <div class="card">
          <div class="card-header">
            <span class="title">出入库统计(本月)</span>
            <el-button text type="primary" @click="$router.push('/report')">
              查看详情
            </el-button>
          </div>
          <el-row :gutter="20">
            <el-col :span="12">
              <el-statistic title="入库数量" :value="operationSummary.inboundQuantity || 0" suffix="吨">
                <template #prefix>
                  <el-icon style="color: #67C23A"><Download /></el-icon>
                </template>
              </el-statistic>
            </el-col>
            <el-col :span="12">
              <el-statistic title="出库数量" :value="operationSummary.outboundQuantity || 0" suffix="吨">
                <template #prefix>
                  <el-icon style="color: #E6A23C"><Upload /></el-icon>
                </template>
              </el-statistic>
            </el-col>
          </el-row>
        </div>
      </el-col>
    </el-row>
    
    <!-- 快捷操作 -->
    <div class="card">
      <div class="card-header">
        <span class="title">快捷操作</span>
      </div>
      <el-row :gutter="20">
        <el-col :xs="12" :sm="8" :md="6" :lg="4">
          <div class="quick-action" @click="$router.push('/inventory/inbound')">
            <el-icon size="32" color="#67C23A"><Download /></el-icon>
            <span>入库登记</span>
          </div>
        </el-col>
        <el-col :xs="12" :sm="8" :md="6" :lg="4">
          <div class="quick-action" @click="$router.push('/inventory/outbound')">
            <el-icon size="32" color="#E6A23C"><Upload /></el-icon>
            <span>出库登记</span>
          </div>
        </el-col>
        <el-col :xs="12" :sm="8" :md="6" :lg="4">
          <div class="quick-action" @click="$router.push('/graincondition/record')">
            <el-icon size="32" color="#409EFF"><DataLine /></el-icon>
            <span>粮情录入</span>
          </div>
        </el-col>
        <el-col :xs="12" :sm="8" :md="6" :lg="4">
          <div class="quick-action" @click="$router.push('/graincondition/alarm')">
            <el-icon size="32" color="#F56C6C"><Bell /></el-icon>
            <span>报警处理</span>
          </div>
        </el-col>
        <el-col :xs="12" :sm="8" :md="6" :lg="4">
          <div class="quick-action" @click="$router.push('/operation/record')">
            <el-icon size="32" color="#909399"><Setting /></el-icon>
            <span>作业管理</span>
          </div>
        </el-col>
        <el-col :xs="12" :sm="8" :md="6" :lg="4">
          <div class="quick-action" @click="$router.push('/report')">
            <el-icon size="32" color="#9b59b6"><DataAnalysis /></el-icon>
            <span>数据报表</span>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import request from '@/api/request'

const overview = ref<any>({})
const grainSummary = ref<any>({})
const operationSummary = ref<any>({})

const fetchData = async () => {
  try {
    const [overviewRes, grainRes, operationRes] = await Promise.all([
      request.get('/report/overview'),
      request.get('/report/grain-condition'),
      request.get('/report/operation')
    ])
    overview.value = overviewRes.data || {}
    grainSummary.value = grainRes.data || {}
    operationSummary.value = operationRes.data || {}
  } catch (error) {
    console.error('获取数据失败', error)
  }
}

onMounted(() => {
  fetchData()
})
</script>

<style lang="scss" scoped>
.dashboard {
  .stat-row {
    margin-bottom: 20px;
    
    .stat-card {
      margin-bottom: 20px;
    }
  }
  
  .quick-action {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: #f5f7fa;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s;
    margin-bottom: 12px;
    
    &:hover {
      background: #e6e8eb;
      transform: translateY(-2px);
    }
    
    span {
      margin-top: 12px;
      font-size: 14px;
      color: #606266;
    }
  }
}
</style>
