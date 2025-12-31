<script setup lang="ts">
import { ref } from 'vue'
import { carTableData, type CarTableRow } from './carTableData'

const data = ref<CarTableRow[]>([])

setTimeout(() => {
  data.value = carTableData
}, 3000)
</script>

<template>
  <div style="width: 100%; overflow: auto;">
    <el-table
      :data="data"
      border
      stripe
      style="width: 100%;"
      table-layout="fixed"
    >
      <el-table-column prop="carId" label="车辆ID" width="80"/>
      <el-table-column prop="carVerifyCode" label="车架号" min-width="150"  />
      <el-table-column prop="carNumber" label="车牌号" width="150" />

      <el-table-column prop="status" label="车辆状态" min-width="150" />
      <el-table-column prop="driverName" label="司机名称" min-width="150" />
      <el-table-column prop="phone" label="司机手机" min-width="150" />

      <el-table-column prop="isBluetoothKey" label="是否绑定钥匙" min-width="150" />
      <el-table-column prop="externalDeviceId" label="设备ID" min-width="150" />
      <el-table-column prop="controlStatus" label="车控状态" width="100" />

      <el-table-column prop="carBrandName" label="品牌/车系/车型" min-width="250" />
      <el-table-column prop="carUser" label="用车方" min-width="150" />
      <el-table-column prop="keyDeviceId" label="钥匙编号" min-width="150" />
      <el-table-column prop="carWarehouseName" label="归属仓库" min-width="150" />

      <el-table-column prop="rentEndTime" label="租赁结束日期" min-width="150" />
      <el-table-column prop="carNature" label="车辆性质" min-width="150" />
      <el-table-column prop="fenceMainSwitch" label="围栏开关" min-width="150" />

      <el-table-column prop="carCertNo" label="车辆证件号" min-width="150" />
      <el-table-column prop="carCertTime" label="车辆证件有效期" min-width="150" />
      <el-table-column prop="certificateNo" label="合格证号" min-width="150" />

      <el-table-column prop="carPrice" label="车辆价格(元)" min-width="150" sortable />
      <el-table-column prop="invoiceTime" label="发票日期" min-width="150" />
      <el-table-column prop="invoiceCode" label="发票代码" min-width="150" />
      <el-table-column prop="invoiceNum" label="发票号码" min-width="150" />
    </el-table>
  </div>
</template>
