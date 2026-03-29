<template>
  <div class="page">
    <div class="page-header"><h2>货位管理</h2></div>
    <div class="card">
      <div class="table-toolbar">
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增货位</el-button>
      </div>
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="positionCode" label="货位编号" width="120" />
        <el-table-column prop="positionName" label="货位名称" width="150" />
        <el-table-column prop="capacity" label="容量(吨)" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '正常' : '停用' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button text type="primary" @click="handleEdit(row)">编辑</el-button>
            <el-button text type="danger" @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination v-model:current-page="page.current" v-model:page-size="page.size" :total="page.total" layout="total, sizes, prev, pager, next" @change="fetchData" class="pagination" />
    </div>
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑货位' : '新增货位'" width="500px">
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="100px">
        <el-form-item label="归属仓房" prop="binId"><el-select v-model="formData.binId" placeholder="请选择仓房" style="width: 100%"><el-option v-for="b in bins" :key="b.id" :label="b.binName" :value="b.id" /></el-select></el-form-item>
        <el-form-item label="货位编号" prop="positionCode"><el-input v-model="formData.positionCode" /></el-form-item>
        <el-form-item label="货位名称" prop="positionName"><el-input v-model="formData.positionName" /></el-form-item>
        <el-form-item label="容量(吨)"><el-input-number v-model="formData.capacity" :min="0" :precision="3" style="width: 100%" /></el-form-item>
        <el-form-item label="状态"><el-radio-group v-model="formData.status"><el-radio :value="1">正常</el-radio><el-radio :value="0">停用</el-radio></el-radio-group></el-form-item>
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
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import request from '@/api/request'

const loading = ref(false), submitting = ref(false), tableData = ref<any[]>([]), dialogVisible = ref(false), isEdit = ref(false), formRef = ref<FormInstance>(), bins = ref<any[]>([])
const page = reactive({ current: 1, size: 10, total: 0 })
const formData = reactive({ id: null as any, binId: null as any, positionCode: '', positionName: '', capacity: null as any, status: 1 })
const rules: FormRules = { binId: [{ required: true, message: '请选择仓房', trigger: 'change' }], positionCode: [{ required: true, message: '请输入货位编号', trigger: 'blur' }] }

const fetchBins = async () => { const res = await request.get('/masterdata/bin/list'); bins.value = res.data || [] }
const fetchData = async () => {
  loading.value = true
  try { const res = await request.get('/masterdata/position/page', { current: page.current, size: page.size }); tableData.value = res.data?.records || []; page.total = res.data?.total || 0 } finally { loading.value = false }
}
const handleAdd = () => { Object.assign(formData, { id: null, binId: null, positionCode: '', positionName: '', capacity: null, status: 1 }); isEdit.value = false; dialogVisible.value = true }
const handleEdit = (row: any) => { Object.assign(formData, row); isEdit.value = true; dialogVisible.value = true }
const handleDelete = (row: any) => { ElMessageBox.confirm('确定要删除该货位吗？', '提示', { type: 'warning' }).then(async () => { await request.delete(`/masterdata/position/${row.id}`); ElMessage.success('删除成功'); fetchData() }) }
const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (valid) { submitting.value = true; try { isEdit.value ? await request.put('/masterdata/position', formData) : await request.post('/masterdata/position', formData); ElMessage.success('操作成功'); dialogVisible.value = false; fetchData() } finally { submitting.value = false } }
  })
}
onMounted(() => { fetchBins(); fetchData() })
</script>
<style lang="scss" scoped>
.table-toolbar { margin-bottom: 16px; }
.pagination { margin-top: 16px; justify-content: flex-end; }
</style>
