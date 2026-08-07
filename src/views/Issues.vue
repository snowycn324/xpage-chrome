<script lang="ts" setup>
import { ref, computed, markRaw, onMounted } from 'vue';
import type { Component } from 'vue';
import { useGlobalStore } from '../stores/global';
import ResetBrowser from "../components/Issues/ResetBrowser.vue";
import LostWallpaper from "../components/Issues/LostWallpaper.vue";
import SetHomepage from "../components/Issues/SetHomepage.vue";
import Wrong from "../components/Issues/Wrong.vue";
import Contact from "../components/Issues/Contact.vue";
import Mobile from "../components/Issues/Mobile.vue";
import { ArrowLeft } from '@icon-park/vue-next';
import { storeToRefs } from 'pinia';

interface FAQItem {
  id: number;
  title: string;
  component: Component; // Component name to be dynamically imported
}

// Mock data for FAQ items, linking to component names
const faqData: FAQItem[] = [
  { id: 1, title: '浏览器关闭后xpage数据被重置', component: markRaw(ResetBrowser) },
  { id: 2, title: 'xpage壁纸丢失', component: markRaw(LostWallpaper) },
  { id: 3, title: 'xpage无法打开或严重异常', component: markRaw(Wrong) },
  { id: 4, title: 'xpage不是浏览器首页', component: markRaw(SetHomepage) },
  { id: 5, title: 'xpage有移动端吗？', component: markRaw(Mobile) },
  { id: 6, title: '如何联系xpage官方', component: markRaw(Contact) },
];

const globalStore = useGlobalStore();
const { isDarkValue } = storeToRefs(globalStore);

const selectedId = ref<number>(1);
const selectedComponent = computed(() => {
  const item = faqData.find(faq => faq.id === selectedId.value);
  return item ? item.component : 'NotFound'; // Fallback component name
});

// Computed classes based on isDarkValue
const bgPageClass = computed(() => isDarkValue.value ? 'bg-gray-900' : 'bg-gray-100');
const bgPanelClass = computed(() => isDarkValue.value ? 'bg-gray-800' : 'bg-white');
const textTitleClass = computed(() => isDarkValue.value ? 'text-gray-100' : 'text-gray-800');
const textBodyClass = computed(() => isDarkValue.value ? 'text-gray-300' : 'text-gray-600');
const divideLineClass = computed(() => isDarkValue.value ? 'divide-gray-700' : 'divide-gray-200');
const hoverBgClass = computed(() => isDarkValue.value ? 'hover:bg-gray-700' : 'hover:bg-gray-50');
const activeBgClass = computed(() => isDarkValue.value ? 'bg-blue-900' : 'bg-blue-100');
const activeTextClass = computed(() => isDarkValue.value ? 'text-blue-200' : 'text-blue-700');

onMounted(() => {
  setTimeout(() => {
    window.open("https://xpagecn.com/info/xpageIssues", "_self");
  }, 2000);
});
</script>

<template>
  <!-- 主容器: 应用 h-screen 和 overflow-hidden -->
  <div :class="[bgPageClass, 'flex flex-col md:flex-row h-screen w-screen']">
    <!-- 左侧面板: 问题列表 -->
    <div class="w-full md:w-1/3 flex flex-col border-r" :class="isDarkValue ? 'border-gray-700' : 'border-gray-200'">
      <div class="p-4 border-b flex items-center justify-between" :class="isDarkValue ? 'border-gray-700' : 'border-gray-200'">
        <router-link to="/" class="flex items-center">
          <ArrowLeft
            theme="outline"
            size="30"
            :fill="isDarkValue ? '#f0f0f0' : '#5a5a49'"
            class="cursor-pointer transition-all duration-300 hover:scale-110"
            :strokeWidth="2"
          />
          <span :class="textTitleClass" class="ml-3 text-lg font-medium">返回首页</span>
        </router-link>
        <h2 :class="[textTitleClass, 'text-xl font-bold ml-2']">XPage新标签页常见问题解答</h2>
      </div>
      <div :class="[bgPanelClass, 'overflow-hidden grow']">
        <ul :class="['divide-y', divideLineClass, 'overflow-y-auto h-full']">
          <li
            v-for="item in faqData"
            :key="item.id"
            @click="selectedId = item.id"
            :class="[
              'p-4 cursor-pointer transition-colors duration-200',
              selectedId === item.id
                ? activeBgClass : hoverBgClass
            ]"
          >
            <h3 :class="[selectedId === item.id ? activeTextClass : textTitleClass, 'font-medium']">{{ item.title }}</h3>
          </li>
        </ul>
      </div>
    </div>

    <!-- 右侧面板: 解决方案组件 -->
    <div class="w-full md:w-2/3 flex flex-col"> <!-- 保持 flex-col 以容纳 header 和 body -->
      <div class="p-4 border-b" :class="[bgPanelClass, isDarkValue ? 'border-gray-700' : 'border-gray-200']">
        <h2 :class="[textTitleClass, 'text-2xl font-bold']">
          {{ faqData.find(f => f.id === selectedId)?.title }}
        </h2>
      </div>
      <!-- 内容区域: 使用 grow 和 overflow-y-auto -->
      <div :class="[bgPanelClass, 'grow overflow-y-auto p-5']">
        <Suspense>
          <!-- 主要内容 -->
          <component :is="selectedComponent" :is-dark="isDarkValue" :class="textTitleClass" />

          <!-- 加载中状态 -->
          <template #fallback>
            <div class="flex justify-center items-center h-full">
              <p :class="[textBodyClass]">加载中...</p>
            </div>
          </template>
        </Suspense>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 如果需要，可以在这里添加额外的样式 */
</style>