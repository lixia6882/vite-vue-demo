<template>
  <div class="about">
    <div id="line-echart" style="width: 200px; height: 200px" ref="lineRef"></div>
    <el-select v-model="query.data_type" placeholder="Select" style="width: 240px">
      <el-option
        v-for="item in options"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
      <el-button @click="handleClick()">搜索</el-button>
    </el-select>
  </div>
</template>
<script lang="ts" setup>
import { reactive, ref, onMounted } from 'vue';
import echarts from '../plugin/echart';
const lineRef = ref<HTMLElement>();
const query = reactive({
  data_type: '',
});
let params = reactive({
  page: 1,
  limit: 1,
});
const options = [
  {
    value: 'Option1',
    label: 'Option1',
  },
  {
    value: 'Option2',
    label: 'Option2',
  },
  {
    value: 'Option3',
    label: 'Option3',
  },
  {
    value: 'Option4',
    label: 'Option4',
  },
  {
    value: 'Option5',
    label: 'Option5',
  },
];

const handleClick = () => {
  params = Object.assign(
    {
      'search[0][field]': 'data_type',
      'search[0][val]': query.data_type,
      'search[0][operator]': 'eq',
    },
    params,
  );
};

onMounted(() => {
  const chart = echarts.init(lineRef.value!);
  chart.setOption({
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        data: [120, 200, 150, 80, 70, 110, 130],
        type: 'bar',
      },
    ],
  });
});
</script>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
