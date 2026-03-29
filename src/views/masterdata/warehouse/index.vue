<template>
  <div class="page">
    <div class="page-header"><h2>库区管理</h2></div>
    <div class="card">
      <div class="table-toolbar">
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增库区</el-button>
      </div>
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="warehouseCode" label="库区编码" width="150" />
        <el-table-column prop="warehouseName" label="粮库名称" min-width="180" />
        <el-table-column prop="address" label="地址" min-width="200" />
        <el-table-column prop="totalCapacity" label="总仓容(吨)" width="120" />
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
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑库区' : '新增库区'" width="500px">
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="100px">
        <el-form-item label="库区编码" prop="warehouseCode"><el-input v-model="formData.warehouseCode" /></el-form-item>
        <el-form-item label="粮库名称" prop="warehouseName"><el-input v-model="formData.warehouseName" /></el-form-item>
        <el-form-item label="地址"><el-input v-model="formData.address" /></el-form-item>
        <el-form-item label="总仓容(吨)"><el-input-number v-model="formData.totalCapacity" :min="0" :precision="3" style="width: 100%" /></el-form-item>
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

const loading = ref(false), submitting = ref(false), tableData = ref<any[]>([]), dialogVisible = ref(false), isEdit = ref(false), formRef = ref<FormInstance>()
const page = reactive({ current: 1, size: 10, total: 0 })
const formData = reactive({ id: null as any, warehouseCode: '', warehouseName: '', address: '', totalCapacity: null as any, status: 1 })
const rules: FormRules = { warehouseCode: [{ required: true, message: '请输入库区编码', trigger: 'blur' }], warehouseName: [{ required: true, message: '请输入粮库名称', trigger: 'blur' }] }

const fetchData = async () => {
  loading.value = true
  try {
    const res = await request.get('/masterdata/warehouse/page', { current: page.current, size: page.size })
    tableData.value = res.data?.records || []
    page.total = res.data?.total || 0
  } finally { loading.value = false }
}

const handleAdd = () => { Object.assign(formData, { id: null, warehouseCode: '', warehouseName: '', address: '', totalCapacity: null, status: 1 }); isEdit.value = false; dialogVisible.value = true }
const handleEdit = (row: any) => { Object.assign(formData, row); isEdit.value = true; dialogVisible.value = true }
const handleDelete = (row: any) => { ElMessageBox.confirm('确定要删除该库区吗？', '提示', { type: 'warning' }).then(async () => { await request.delete(`/masterdata/warehouse/${row.id}`); ElMessage.success('删除成功'); fetchData() }) }
const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (valid) { submitting.value = true; try { isEdit.value ? await request.put('/masterdata/warehouse', formData) : await request.post('/masterdata/warehouse', formData); ElMessage.success('操作成功'); dialogVisible.value = false; fetchData() } finally { submitting.value = false } }
  })
}
onMounted(() => fetchData())
</script>
<style lang="scss" scoped>
.table-toolbar { margin-bottom: 16px; }
.pagination { margin-top: 16px; justify-content: flex-end; }
</style>
