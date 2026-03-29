<template>
  <div class="page">
    <div class="page-header"><h2>报警管理</h2></div>
    <div class="card">
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="alarmNo" label="报警编号" width="180" />
        <el-table-column prop="binName" label="仓房" width="120" />
        <el-table-column prop="alarmContent" label="报警内容" min-width="200" />
        <el-table-column prop="alarmLevel" label="级别" width="80">
          <template #default="{ row }">
            <el-tag :type="row.alarmLevel === 3 ? 'danger' : row.alarmLevel === 2 ? 'warning' : 'info'">{{ row.alarmLevel === 3 ? '紧急' : row.alarmLevel === 2 ? '严重' : '一般' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 0 ? 'danger' : row.status === 1 ? 'warning' : 'success'">{{ row.status === 0 ? '未处理' : row.status === 1 ? '已确认' : '已处理' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="报警时间" width="180" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button text type="primary" @click="handleProcess(row)" v-if="row.status === 0">处理</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination v-model:current-page="page.current" v-model:page-size="page.size" :total="page.total" layout="total, sizes, prev, pager, next" @change="fetchData" class="pagination" />
    </div>
    <el-dialog v-model="dialogVisible" title="处理报警" width="500px">
      <el-form :model="formData" label-width="80px">
        <el-form-item label="处理状态"><el-radio-group v-model="formData.status"><el-radio :value="1">已确认</el-radio><el-radio :value="2">已处理</el-radio></el-radio-group></el-form-item>
        <el-form-item label="处理备注"><el-input v-model="formData.handleRemark" type="textarea" /></el-form-item>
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
import request from '@/api/request'

const loading = ref(false), submitting = ref(false), tableData = ref<any[]>([]), dialogVisible = ref(false)
const currentAlarmId = ref<number | null>(null)
const page = reactive({ current: 1, size: 10, total: 0 })
const formData = reactive({ status: 1, handleRemark: '' })

const fetchData = async () => { loading.value = true; try { const res = await request.get('/graincondition/alarm/page', { current: page.current, size: page.size }); tableData.value = res.data?.records || []; page.total = res.data?.total || 0 } finally { loading.value = false } }
const handleProcess = (row: any) => { currentAlarmId.value = row.id; formData.status = 1; formData.handleRemark = ''; dialogVisible.value = true }
const handleSubmit = async () => { submitting.value = true; try { await request.put('/graincondition/alarm/handle', { alarmId: currentAlarmId.value, ...formData }); ElMessage.success('处理成功'); dialogVisible.value = false; fetchData() } finally { submitting.value = false } }
onMounted(() => fetchData())
</script>
<style lang="scss" scoped>.pagination { margin-top: 16px; justify-content: flex-end; }</style>
