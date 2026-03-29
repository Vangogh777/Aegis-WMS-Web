<template>
  <div class="page">
    <div class="page-header"><h2>粮情记录</h2></div>
    <div class="card">
      <div class="table-toolbar">
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>录入粮情</el-button>
      </div>
      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="recordNo" label="记录编号" width="180" />
        <el-table-column prop="binName" label="仓房" width="120" />
        <el-table-column prop="recordDate" label="检测日期" width="120" />
        <el-table-column prop="maxGrainTemp" label="最高粮温" width="100"><template #default="{ row }">{{ row.maxGrainTemp }}℃</template></el-table-column>
        <el-table-column prop="minGrainTemp" label="最低粮温" width="100"><template #default="{ row }">{{ row.minGrainTemp }}℃</template></el-table-column>
        <el-table-column prop="avgGrainTemp" label="平均粮温" width="100"><template #default="{ row }">{{ row.avgGrainTemp }}℃</template></el-table-column>
        <el-table-column prop="insectLevelName" label="虫情" width="100" />
        <el-table-column label="操作" width="100" fixed="right">
          <template #default="{ row }">
            <el-button text type="primary" @click="handleView(row)">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination v-model:current-page="page.current" v-model:page-size="page.size" :total="page.total" layout="total, sizes, prev, pager, next" @change="fetchData" class="pagination" />
    </div>
    <el-dialog v-model="dialogVisible" title="粮情录入" width="700px">
      <el-form ref="formRef" :model="formData" :rules="rules" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12"><el-form-item label="仓房" prop="binId"><el-select v-model="formData.binId" style="width: 100%"><el-option v-for="b in bins" :key="b.id" :label="b.binName" :value="b.id" /></el-select></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="检测日期" prop="recordDate"><el-date-picker v-model="formData.recordDate" type="date" style="width: 100%" /></el-form-item></el-col>
        </el-row>
        <el-divider content-position="left">环境温湿度</el-divider>
        <el-row :gutter="20">
          <el-col :span="12"><el-form-item label="仓外温度"><el-input-number v-model="formData.outerTemp" :precision="2" style="width: 100%" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="仓外湿度"><el-input-number v-model="formData.outerHumidity" :precision="2" style="width: 100%" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="仓内温度"><el-input-number v-model="formData.innerTemp" :precision="2" style="width: 100%" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="仓内湿度"><el-input-number v-model="formData.innerHumidity" :precision="2" style="width: 100%" /></el-form-item></el-col>
        </el-row>
        <el-divider content-position="left">粮温信息</el-divider>
        <el-row :gutter="20">
          <el-col :span="8"><el-form-item label="最高粮温"><el-input-number v-model="formData.maxGrainTemp" :precision="2" style="width: 100%" /></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="最低粮温"><el-input-number v-model="formData.minGrainTemp" :precision="2" style="width: 100%" /></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="平均粮温"><el-input-number v-model="formData.avgGrainTemp" :precision="2" style="width: 100%" /></el-form-item></el-col>
        </el-row>
        <el-divider content-position="left">虫情气体</el-divider>
        <el-row :gutter="20">
          <el-col :span="12"><el-form-item label="虫情等级"><el-select v-model="formData.insectLevel" style="width: 100%"><el-option label="无虫" value="NONE" /><el-option label="基本无虫" value="BASIC" /><el-option label="一般虫粮" value="NORMAL" /><el-option label="严重虫粮" value="SERIOUS" /></el-select></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="O2浓度"><el-input-number v-model="formData.o2Concentration" :precision="2" style="width: 100%" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="CO2浓度"><el-input-number v-model="formData.co2Concentration" :precision="2" style="width: 100%" /></el-form-item></el-col>
          <el-col :span="12"><el-form-item label="水分含量"><el-input-number v-model="formData.moistureContent" :precision="2" style="width: 100%" /></el-form-item></el-col>
        </el-row>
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

const loading = ref(false), submitting = ref(false), tableData = ref<any[]>([]), dialogVisible = ref(false), formRef = ref<FormInstance>(), bins = ref<any[]>([])
const page = reactive({ current: 1, size: 10, total: 0 })
const formData = reactive({ binId: null as any, recordDate: null as any, outerTemp: null, outerHumidity: null, innerTemp: null, innerHumidity: null, maxGrainTemp: null, minGrainTemp: null, avgGrainTemp: null, insectLevel: 'NONE', o2Concentration: null, co2Concentration: null, moistureContent: null })
const rules: FormRules = { binId: [{ required: true, message: '请选择仓房', trigger: 'change' }], recordDate: [{ required: true, message: '请选择检测日期', trigger: 'change' }] }

const fetchData = async () => { loading.value = true; try { const res = await request.get('/graincondition/record/page', { current: page.current, size: page.size }); tableData.value = res.data?.records || []; page.total = res.data?.total || 0 } finally { loading.value = false } }
const handleAdd = () => { dialogVisible.value = true }
const handleView = (row: any) => { /* TODO */ }
const handleSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (valid) { submitting.value = true; try { await request.post('/graincondition/record', formData); ElMessage.success('录入成功'); dialogVisible.value = false; fetchData() } finally { submitting.value = false } }
  })
}
onMounted(() => { fetchData(); request.get('/masterdata/bin/list').then(r => bins.value = r.data || []) })
</script>
<style lang="scss" scoped>.table-toolbar { margin-bottom: 16px; }.pagination { margin-top: 16px; justify-content: flex-end; }</style>
