<template>
  <div class="page">
    <div class="page-header"><h2>作业记录</h2></div>
    <div class="card">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="recordNo" label="记录编号" width="180" />
        <el-table-column prop="binName" label="仓房" width="120" />
        <el-table-column prop="operationType" label="作业类型" width="100">
          <template #default="{ row }">
            <el-tag>{{ { ventilation: '通风', aeration: '气调', temperature: '控温', fumigation: '熏蒸' }[row.operationType] || row.operationType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="totalDurationMinutes" label="时长(分钟)" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 0 ? 'info' : row.status === 1 ? 'warning' : row.status === 2 ? 'success' : 'danger'">{{ ['待执行', '作业中', '已完成', '已取消'][row.status] }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button text type="success" @click="handleStart(row)" v-if="row.status === 0">启动</el-button>
            <el-button text type="primary" @click="handleComplete(row)" v-if="row.status === 1">完成</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination v-model:current-page="page.current" v-model:page-size="page.size" :total="page.total" layout="total, sizes, prev, pager, next" @change="fetchData" class="pagination" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import request from '@/api/request'

const loading = ref(false), tableData = ref<any[]>([])
const page = reactive({ current: 1, size: 10, total: 0 })

const fetchData = async () => { loading.value = true; try { const res = await request.get('/operation/record/page', { current: page.current, size: page.size }); tableData.value = res.data?.records || []; page.total = res.data?.total || 0 } finally { loading.value = false } }
const handleStart = async (row: any) => { await request.post(`/operation/record/${row.id}/start`, { operatorId: 1, operatorName: '管理员' }); ElMessage.success('作业已启动'); fetchData() }
const handleComplete = async (row: any) => { await request.post(`/operation/record/${row.id}/complete`, { operatorId: 1, operatorName: '管理员' }); ElMessage.success('作业已完成'); fetchData() }
onMounted(() => fetchData())
</script>
<style lang="scss" scoped>.pagination { margin-top: 16px; justify-content: flex-end; }</style>
