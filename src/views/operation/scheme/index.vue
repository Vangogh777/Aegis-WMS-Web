<template>
  <div class="page">
    <div class="page-header"><h2>作业方案</h2></div>
    <div class="card">
      <div class="table-toolbar">
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增方案</el-button>
      </div>
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="schemeCode" label="方案编码" width="150" />
        <el-table-column prop="schemeName" label="方案名称" min-width="180" />
        <el-table-column prop="operationType" label="作业类型" width="120">
          <template #default="{ row }">
            <el-tag>{{ { ventilation: '通风', aeration: '气调', temperature: '控温', fumigation: '熏蒸' }[row.operationType] || row.operationType }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">{{ row.status === 1 ? '启用' : '禁用' }}</el-tag>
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
    <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑方案' : '新增方案'" width="500px">
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="100px">
        <el-form-item label="方案编码" prop="schemeCode"><el-input v-model="formData.schemeCode" /></el-form-item>
        <el-form-item label="方案名称" prop="schemeName"><el-input v-model="formData.schemeName" /></el-form-item>
        <el-form-item label="作业类型" prop="operationType"><el-select v-model="formData.operationType" style="width: 100%"><el-option label="通风作业" value="ventilation" /><el-option label="气调作业" value="aeration" /><el-option label="控温作业" value="temperature" /><el-option label="熏蒸作业" value="fumigation" /></el-select></el-form-item>
        <el-form-item label="温度阈值"><el-input-number v-model="formData.tempThreshold" :precision="2" style="width: 100%" /></el-form-item>
        <el-form-item label="状态"><el-radio-group v-model="formData.status"><el-radio :value="1">启用</el-radio><el-radio :value="0">禁用</el-radio></el-radio-group></el-form-item>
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
const formData = reactive({ id: null as any, schemeCode: '', schemeName: '', operationType: '', tempThreshold: null as any, status: 1 })
const rules: FormRules = { schemeCode: [{ required: true, message: '请输入方案编码', trigger: 'blur' }], schemeName: [{ required: true, message: '请输入方案名称', trigger: 'blur' }], operationType: [{ required: true, message: '请选择作业类型', trigger: 'change' }] }

const fetchData = async () => { loading.value = true; try { const res = await request.get('/operation/scheme/page', { current: page.current, size: page.size }); tableData.value = res.data?.records || []; page.total = res.data?.total || 0 } finally { loading.value = false } }
const handleAdd = () => { Object.assign(formData, { id: null, schemeCode: '', schemeName: '', operationType: '', tempThreshold: null, status: 1 }); isEdit.value = false; dialogVisible.value = true }
const handleEdit = (row: any) => { Object.assign(formData, row); isEdit.value = true; dialogVisible.value = true }
const handleDelete = (row: any) => { ElMessageBox.confirm('确定要删除该方案吗？', '提示', { type: 'warning' }).then(async () => { await request.delete(`/operation/scheme/${row.id}`); ElMessage.success('删除成功'); fetchData() }) }
const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (valid) { submitting.value = true; try { isEdit.value ? await request.put('/operation/scheme', formData) : await request.post('/operation/scheme', formData); ElMessage.success('操作成功'); dialogVisible.value = false; fetchData() } finally { submitting.value = false } }
  })
}
onMounted(() => fetchData())
</script>
<style lang="scss" scoped>.table-toolbar { margin-bottom: 16px; }.pagination { margin-top: 16px; justify-content: flex-end; }</style>
