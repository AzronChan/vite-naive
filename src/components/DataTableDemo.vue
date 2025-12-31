<script setup lang="ts">
import { computed, h, ref } from 'vue'
import type { DataTableColumns } from 'naive-ui'
import { NCard, NDataTable, NTag } from 'naive-ui'
import { carTableData, type CarTableRow } from './carTableData'

type Row = CarTableRow

const data = ref<Row[]>([])

setTimeout(() => {
    data.value = carTableData
}, 3000);

const columns = computed<DataTableColumns<Row>>(() => [
    {
        key: 'carId',
        title: '车辆ID',
        width: 80,
        align: 'left',
        fixed: 'left',
        ellipsis: { tooltip: true },

    },
    {
        key: 'carVerifyCode',
        title: '车架号',
        minWidth: 150,
        align: 'left',
        fixed: 'left',
        ellipsis: { tooltip: true }
    },
    { key: 'carNumber', title: '车牌号', width: 150, align: 'left', ellipsis: { tooltip: true } },

    {
        key: 'status',
        title: '车辆状态',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true },

    },
    {
        key: 'driverName',
        title: '司机名称',
        align: 'left',
        minWidth: 150,
        ellipsis: {
            tooltip: true
        }
    },
    {
        key: 'phone',
        title: '司机手机',
        align: 'left',
        minWidth: 150,
        ellipsis: {
            tooltip: true
        }
    },
    {
        key: 'isBluetoothKey',
        title: '是否绑定钥匙',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true },
    },
    {
        key: 'externalDeviceId',
        title: '设备ID',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true }
    },
    {
        key: 'controlStatus',
        title: '车控状态',
        width: 100,
        align: 'left',
    },
    {
        key: 'carBrandName',
        title: '品牌/车系/车型',
        minWidth: 250,
        align: 'left',
        ellipsis: { tooltip: true },
        render: row => {
        }
    },
    { key: 'carUser', title: '用车方', minWidth: 150, align: 'left', ellipsis: { tooltip: true } },
    {
        key: 'keyDeviceId',
        title: '钥匙编号',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true }
    },
    { key: 'carWarehouseName', title: '归属仓库', minWidth: 150, align: 'left', ellipsis: { tooltip: true } },
    {
        key: 'rentEndTime',
        title: '租赁结束日期',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true },
        render: row => {
        }
    },
    {
        key: 'carNature',
        title: '车辆性质',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true },
        render: row => {
        }
    },
    {
        key: 'fenceMainSwitch',
        title: '围栏开关',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true },
        render: row => {
        }
    },
    {
        key: 'carCertNo',
        title: '车辆证件号',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true }
    },
    {
        key: 'carCertTime',
        title: '车辆证件有效期',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true },
        render: row => {
        }
    },
    {
        key: 'certificateNo',
        title: '合格证号',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true }
    },
    {
        key: 'carPrice',
        title: '车辆价格(元)',
        minWidth: 150,
        align: 'left',
        sorter: 'default',
        ellipsis: { tooltip: true }
    },
    {
        key: 'invoiceTime',
        title: '发票日期',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true },
        render: row => {
        }
    },
    {
        key: 'invoiceCode',
        title: '发票代码',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true }
    },
    {
        key: 'invoiceNum',
        title: '发票号码',
        minWidth: 150,
        align: 'left',
        ellipsis: { tooltip: true }
    }
])

function getRowIdentity(row: Row): string {
    return row.carId.toString()
}
</script>

<template>
    <NCard title="用户列表" :bordered="false">
        <NDataTable :columns="columns" :data="data" :row-key="getRowIdentity" :pagination="{ pageSize: 10 }" scrollX="4000" :single-line="false"
            striped />
    </NCard>
</template>
