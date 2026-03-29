<template>
  <div class="page">
    <div class="page-header"><h2>仓房管理</h2></div>
    <div class="card">
      <div class="table-toolbar">
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增仓房</el-button>
      </div>
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="binCode" label="仓房编号" width="120" />
        <el-table-column prop="binName" label="仓房名称" width="150" />
        <el-table-column prop="binType" label="仓型" width="120" />
        <el-table-column prop="capacity" label="仓容(吨)" width="120" />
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
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑仓房' : '新增仓房'" width="500px">
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="100px">
        <el-form-item label="归属库区" prop="warehouseId"><el-select v-model="formData.warehouseId" placeholder="请选择库区" style="width: 100%"><el-option v-for="w in warehouses" :key="w.id" :label="w.warehouseName" :value="w.id" /></el-select></el-form-item>
        <el-form-item label="仓房编号" prop="binCode"><el-input v-model="formData.binCode" /></el-form-item>
        <el-form-item label="仓房名称" prop="binName"><el-input v-model="formData.binName" /></el-form-item>
        <el-form-item label="仓型"><el-select v-model="formData.binType" placeholder="请选择仓型" style="width: 100%"><el-option label="高大平房仓" value="高大平房仓" /><el-option label="浅圆仓" value="浅圆仓" /><el-option label="立筒仓" value="立筒仓" /></el-select></el-form-item>
        <el-form-item label="仓容(吨)"><el-input-number v-model="formData.capacity" :min="0" :precision="3" style="width: 100%" /></el-form-item>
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

const loading = ref(false), submitting = ref(false), tableData = ref<any[]>([]), dialogVisible = ref(false), isEdit = ref(false), formRef = ref<FormInstance>(), warehouses = ref<any[]>([])
const page = reactive({ current: 1, size: 10, total: 0 })
const formData = reactive({ id: null as any, warehouseId: null as any, binCode: '', binName: '', binType: '', capacity: null as any, status: 1 })
const rules: FormRules = { warehouseId: [{ required: true, message: '请选择库区', trigger: 'change' }], binCode: [{ required: true, message: '请输入仓房编号', trigger: 'blur' }], binName: [{ required: true, message: '请输入仓房名称', trigger: 'blur' }] }

const fetchWarehouses = async () => { const res = await request.get('/masterdata/warehouse/list'); warehouses.value = res.data || [] }
const fetchData = async () => {
  loading.value = true
  try { const res = await request.get('/masterdata/bin/page', { current: page.current, size: page.size }); tableData.value = res.data?.records || []; page.total = res.data?.total || 0 } finally { loading.value = false }
}
const handleAdd = () => { Object.assign(formData, { id: null, warehouseId: null, binCode: '', binName: '', binType: '', capacity: null, status: 1 }); isEdit.value = false; dialogVisible.value = true }
const handleEdit = (row: any) => { Object.assign(formData, row); isEdit.value = true; dialogVisible.value = true }
const handleDelete = (row: any) => { ElMessageBox.confirm('确定要删除该仓房吗？', '提示', { type: 'warning' }).then(async () => { await request.delete(`/masterdata/bin/${row.id}`); ElMessage.success('删除成功'); fetchData() }) }
const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (valid) { submitting.value = true; try { isEdit.value ? await request.put('/masterdata/bin', formData) : await request.post('/masterdata/bin', formData); ElMessage.success('操作成功'); dialogVisible.value = false; fetchData() } finally { submitting.value = false } }
  })
}
onMounted(() => { fetchWarehouses(); fetchData() })
</script>
<style lang="scss" scoped>
.table-toolbar { margin-bottom: 16px; }
.pagination { margin-top: 16px; justify-content: flex-end; }
</style>
