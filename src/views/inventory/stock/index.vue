<template>
  <div class="page">
    <div class="page-header"><h2>库存查询</h2></div>
    <div class="card">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="binCode" label="仓房" width="120" />
        <el-table-column prop="positionCode" label="货位" width="120" />
        <el-table-column prop="varietyName" label="品种" width="100" />
        <el-table-column prop="quantity" label="库存量(吨)" width="120" />
        <el-table-column prop="grade" label="等级" width="80" />
        <el-table-column prop="harvestYear" label="收获年份" width="100" />
      </el-table>
      <el-pagination v-model:current-page="page.current" v-model:page-size="page.size" :total="page.total" layout="total, sizes, prev, pager, next" @change="fetchData" class="pagination" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import request from '@/api/request'

const loading = ref(false), tableData = ref<any[]>([])
const page = reactive({ current: 1, size: 10, total: 0 })

const fetchData = async () => {
  loading.value = true
  try { const res = await request.get('/inventory/stock/page', { current: page.current, size: page.size }); tableData.value = res.data?.records || []; page.total = res.data?.total || 0 } finally { loading.value = false }
}
onMounted(() => fetchData())
</script>
<style lang="scss" scoped>.pagination { margin-top: 16px; justify-content: flex-end; }</style>
