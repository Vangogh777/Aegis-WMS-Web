<template>
  <div class="page">
    <div class="page-header"><h2>出库管理</h2></div>
    <div class="card">
      <div class="table-toolbar">
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>出库登记</el-button>
      </div>
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="orderNo" label="出库单号" width="180" />
        <el-table-column prop="varietyName" label="品种" width="100" />
        <el-table-column prop="quantity" label="数量(吨)" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 2 ? 'success' : row.status === 1 ? 'warning' : 'info'">{{ row.status === 2 ? '已完成' : row.status === 1 ? '待审核' : '已取消' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
      </el-table>
      <el-pagination v-model:current-page="page.current" v-model:page-size="page.size" :total="page.total" layout="total, sizes, prev, pager, next" @change="fetchData" class="pagination" />
    </div>
    <el-dialog v-model="dialogVisible" title="出库登记" width="600px">
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="100px">
        <el-form-item label="货位" prop="positionId"><el-select v-model="formData.positionId" placeholder="请选择货位" style="width: 100%"><el-option v-for="p in positions" :key="p.id" :label="p.positionName" :value="p.id" /></el-select></el-form-item>
        <el-form-item label="数量(吨)" prop="quantity"><el-input-number v-model="formData.quantity" :min="0" :precision="3" style="width: 100%" /></el-form-item>
        <el-form-item label="备注"><el-input v-model="formData.remark" type="textarea" /></el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import request from '@/api/request'

const loading = ref(false), submitting = ref(false), tableData = ref<any[]>([]), dialogVisible = ref(false), formRef = ref<FormInstance>(), positions = ref<any[]>([])
const page = reactive({ current: 1, size: 10, total: 0 })
const formData = reactive({ positionId: null as any, quantity: null as any, remark: '' })
const rules: FormRules = { positionId: [{ required: true, message: '请选择货位', trigger: 'change' }], quantity: [{ required: true, message: '请输入数量', trigger: 'blur' }] }

const fetchData = async () => { loading.value = true; try { const res = await request.get('/inventory/outbound/page', { current: page.current, size: page.size }); tableData.value = res.data?.records || []; page.total = res.data?.total || 0 } finally { loading.value = false } }
const handleAdd = () => { Object.assign(formData, { positionId: null, quantity: null, remark: '' }); dialogVisible.value = true }
const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (valid) { submitting.value = true; try { await request.post('/inventory/outbound', formData); ElMessage.success('出库成功'); dialogVisible.value = false; fetchData() } finally { submitting.value = false } }
  })
}
onMounted(() => { fetchData(); request.get('/masterdata/position/list').then(r => positions.value = r.data || []) })
</script>
<style lang="scss" scoped>.table-toolbar { margin-bottom: 16px; }.pagination { margin-top: 16px; justify-content: flex-end; }</style>
