<script lang="ts" setup>
import { CheckOne, DarkMode, Router } from '@icon-park/vue-next';
import { useGlobalStore } from "@/stores/global"
import { useRoute } from 'vue-router';
import { storeToRefs } from 'pinia';
import Logo from "../assets/imgs/logo.png";
import YomuLogo from "../assets/imgs/yomuLogo.png";
import Police from "../assets/imgs/Police.png";
import { onMounted } from 'vue';

const globalStore = useGlobalStore();
const { isDarkValue, activeProduct } = storeToRefs(globalStore);
const { toggleDarkMode } = globalStore;

onMounted(() => {
  setTimeout(() => {
    window.open("https://xpagecn.com/info", "_self");
  }, 2000);
});

const route = useRoute()
// const handleHashRedirect = () => {
//   const fullPath = route.fullPath;
//   const uuidPattern = /\/#\/seeYouAgain\/([a-f0-9]{8}-?[a-f0-9]{4}-?[a-f0-9]{4}-?[a-f0-9]{4}-?[a-f0-9]{12})$/i
//   const match = fullPath.match(uuidPattern)

//   if (match && match[1]) {
//     const uuid = match[1];
//     navigateTo(`/seeYouAgain/${uuid}`, { replace: true });
//   }
// };

// onMounted(() => {
//   handleHashRedirect();
// });

function goToProduct() {
  const getProductElement =  document.getElementById("getProduct");
  getProductElement?.scrollIntoView({
    behavior: "smooth",
  });
}

function goToLink(link: string) {
  window.open(link, "_blank");
}
</script>

<template>
    <div class="min-h-screen flex flex-col">
    <!-- 导航栏 -->
    <header
      class="sticky top-0 z-50 glass transition-all shadow"
      :class="[isDarkValue ? 'bg-gray-900 border-b border-gray-700' : 'bg-white/80']"
    >
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-4">
          <div class="flex items-center space-x-2 bg-linear-to-br from-[#165DFF] to-[#7B61FF] px-3 py-4 rounded-xl">
            <span class="text-xs text-white">Mcfy</span>
          </div>

          <div class="flex items-center space-x-4">
            <!-- 产品选择器 -->
            <div class="hidden md:flex items-center space-x-4">
              <button
                @click="activeProduct = 'xpage'"
                :class="[
                  isDarkValue
                    ? activeProduct === 'xpage' ? 'border-[#00C8B3]' : 'border-transparent'
                    : activeProduct === 'xpage' ? 'border-[#00C8B3]' : 'border-transparent',
                  activeProduct === 'xpage' ? 'scale-105 opacity-100' : 'opacity-50',
                  isDarkValue ? 'hover:hover:bg-white0/70' : 'hover:bg-gray-300/20',
                ]"
                class="border-b-2 flex items-center space-x-2 px-3 py-2 rounded-lg text-white transition-all cursor-pointer"
              >
                <div
                  :class="[isDarkValue ? 'bg-white' : 'bg-zinc-300/50']"
                  class="w-8 h-8 rounded-full flex items-center justify-center"
                >
                  <img alt="XPage新标签页" draggable="false" class="logo" :src="Logo" width="25" height="25" />
                </div>
                <div>
                  <p :class="[isDarkValue ? 'text-white' : 'text-zinc-700']" class="text-start text-base">XPage</p>
                  <p :class="[isDarkValue ? 'text-gray-400' : 'text-zinc-500']" class="text-xs mt-0.5">不仅美化，更是实用</p>
                </div>
              </button>

              <button
                @click="activeProduct = 'yomu'"
                :class="[
                  isDarkValue
                    ? activeProduct === 'yomu' ? 'border-[#00C8B3]' : 'border-transparent'
                    : activeProduct === 'yomu' ? 'border-[#00C8B3]' : 'border-transparent',
                  activeProduct === 'yomu' ? 'scale-105 opacity-100' : 'opacity-50',
                  isDarkValue ? 'hover:hover:bg-white0/70' : 'hover:bg-gray-300/20',
                ]"
                class="border-b-2 flex items-center space-x-2 px-3 py-2 rounded-lg transition-all cursor-pointer"
              >
                <div
                  :class="[isDarkValue ? 'bg-white' : 'bg-zinc-300/50']"
                  class="w-8 h-8 rounded-full flex items-center justify-center"
                >
                  <img alt="柚木新标签页" draggable="false" class="logo" :src="YomuLogo" width="25" height="25" />
                </div>
                <div>
                  <p :class="[isDarkValue ? 'text-white' : 'text-zinc-700']" class="text-start text-base">柚木</p>
                  <p :class="[isDarkValue ? 'text-gray-400' : 'text-zinc-500']" class="text-xs mt-0.5">轻量美观，隐私至上</p>
                </div>
              </button>
            </div>

            <!-- 暗黑模式切换 -->
            <button
              @click="toggleDarkMode"
              :class="[isDarkValue ? 'bg-zinc-800 hover:bg-zinc-900' : 'bg-gray-300/50 hover:bg-gray-400/40']"
              class="cursor-pointer w-10 h-10 rounded-full flex items-center justify-center dark: transition-all"
            >
              <dark-mode :class="[isDarkValue ? 'text-white' : '']" theme="outline" size="24" :strokeWidth="2"/>
            </button>

            <!-- 移动端菜单按钮 -->
            <!-- <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-dark-surface-hover transition-all">
              <i :class="mobileMenuOpen ? 'fa fa-times' : 'fa fa-bars'"></i>
            </button> -->
          </div>
        </div>
      </div>

      <!-- 移动端产品选择器 -->
      <!-- <div v-if="mobileMenuOpen" class="md:hidden bg-white dark:bg-dark-surface border-t border-gray-200 dark:border-gray-700 animate-slide-down">
        <div class="container mx-auto px-4 py-3">
          <div class="flex flex-col space-y-2">
            <button @click="activeProduct = 'xpage'; mobileMenuOpen = false" :class="activeProduct === 'xpage' ? 'bg-primary/10 dark:bg-dark-primary/20 text-primary dark:text-dark-primary font-medium' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:hover:bg-dark-surface-hover transition-colors'" class="flex items-center space-x-2 px-3 py-3 rounded-lg">
              <div class="w-8 h-8 rounded-full bg-primary/10 dark:bg-dark-primary/20 flex items-center justify-center">
                <span class="text-xs font-bold text-primary dark:text-dark-primary">X</span>
              </div>
              <span>XPage新标签页</span>
            </button>

            <button @click="activeProduct = 'yomu'; mobileMenuOpen = false" :class="activeProduct === 'yomu' ? 'bg-secondary/10 dark:bg-dark-secondary/20 text-secondary dark:text-dark-secondary font-medium' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:hover:bg-dark-surface-hover transition-colors'" class="flex items-center space-x-2 px-3 py-3 rounded-lg">
              <div class="w-8 h-8 rounded-full bg-secondary/10 dark:bg-dark-secondary/20 flex items-center justify-center">
                <span class="text-xs font-bold text-secondary dark:text-dark-secondary">柚</span>
              </div>
              <span>柚木新标签页</span>
            </button>
          </div>
        </div>
      </div> -->
    </header>

    <!-- 主内容区 -->
    <main :class="[isDarkValue ? 'bg-gray-900' : 'bg-white']">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <!-- 产品标题区域 -->
        <div class="mb-12 text-center">
          <h1 class="text-[clamp(1.8rem,5vw,3.5rem)] font-bold mb-4">
            <div class="flex flex-col md:flex-row md:justify-center items-center animate-pulse">
              <span class="bg-clip-text bg-linear-to-r from-[#165DFF] to-[#7B61FF] text-transparent mb-2 md:mb-0">XPage新标签页</span>
              <span class="hidden md:inline text-gray-700 dark:text-gray-300 mx-2"> & </span>
              <span class="bg-clip-text bg-linear-to-r from-[#7B61FF] to-[#00C8B3] text-transparent">柚木新标签页</span>
            </div>
          </h1>
          <p :class="[isDarkValue ? 'text-gray-300' : 'text-gray-600']" class="text-lg mx-auto">
            高效、美观、安全的浏览器起始页，已上架Edge、Chrome、Firefox、360极速版扩展商店，也支持网页版
          </p>
        </div>

        <!-- 产品卡片 -->
        <div class="relative">
          <!-- 背景装饰 -->
          <div class="absolute -z-10 w-full h-full rounded-2xl bg-linear-to-br from-primary/5 to-secondary/5 dark:from-dark-primary/5 dark:to-dark-secondary/5 blur-xl"></div>

          <!-- 产品切换指示器 -->
          <div class="md:hidden flex justify-center mb-6">
            <div class="inline-flex items-center p-1 rounded-full bg-gray-100 dark:bg-dark-surface">
              <button @click="activeProduct = 'xpage'" :class="activeProduct === 'xpage' ? 'bg-white dark:bg-dark-background text-primary dark:text-dark-primary shadow-md' : 'text-gray-600 dark:text-gray-400'" class="px-4 py-2 rounded-full text-sm font-medium transition-all">XPage</button>
              <button @click="activeProduct = 'yomu'" :class="activeProduct === 'yomu' ? 'bg-white dark:bg-dark-background text-secondary dark:text-dark-secondary shadow-md' : 'text-gray-600 dark:text-gray-400'" class="px-4 py-2 rounded-full text-sm font-medium transition-all">柚木</button>
            </div>
          </div>

          <!-- 产品内容区 -->
          <div
            class="rounded-2xl shadow-xl overflow-hidden border transition-all duration-500"
            :class="[isDarkValue ? 'bg-zinc-600 text-white border-gray-700' : 'bg-white border-gray-200 text-zinc-800']"
          >
            <div class="grid md:grid-cols-2 gap-6">
              <!-- 产品信息 -->
              <div :class="[isDarkValue ? '' : 'bg-zinc-200/30']" class="p-6 md:p-10 flex flex-col justify-center">
                <!-- 产品标识 -->
                <div :class="activeProduct === 'xpage' ? 'mb-2' : 'mb-8'">
                  <div class="flex items-center space-x-3 mb-4">
                    <div class="rounded-xl flex items-center justify-center" v-if="activeProduct === 'xpage'">
                      <div
                        :class="[isDarkValue ? 'bg-white' : 'bg-gray-300/50']"
                        class="w-10 h-10 rounded-full flex items-center justify-center"
                      >
                        <img alt="XPage新标签页" draggable="false" class="logo" :src="Logo" width="28" height="28" />
                      </div>
                    </div>
                    <div class="rounded-xl flex items-center justify-center" v-else>
                      <div
                        :class="[isDarkValue ? 'bg-white' : 'bg-gray-300/50']"
                        class="w-10 h-10 rounded-full flex items-center justify-center"
                      >
                        <img alt="柚木新标签页" draggable="false" class="logo" :src="YomuLogo" width="28" height="28" />
                      </div>
                    </div>
                    <div>
                      <h2 class="text-2xl font-bold" v-if="activeProduct === 'xpage'">XPage新标签页</h2>
                      <h2 class="text-2xl font-bold" v-else>柚木新标签页</h2>
                      <p :class="[isDarkValue ? 'text-gray-300' : '']" class="text-xs mt-1" v-if="activeProduct === 'xpage'">不仅美化，更是实用</p>
                      <p :class="[isDarkValue ? 'text-gray-300' : '']" class="text-xs mt-1" v-else>轻量美观，隐私至上</p>
                    </div>
                  </div>
                  <!-- 分隔线 -->
                  <div :class="[isDarkValue ? 'bg-[#00C8B3]' : 'bg-[#00C8B3]']" class="h-0.5 w-60"></div>
                </div>
                <!-- 产品描述 -->
                <div class="mb-8 space-y-4" v-if="activeProduct === 'xpage'">
                  <router-link to="xpageIssues">
                    <button class="p-2 mb-3 rounded text-sm font-bold relative top-1 cursor-pointer transition-all duration-300 hover:scale-105 bg-red-600/80 text-zinc-100">常见问题解答</button>
                  </router-link>
                  <p class="text-lg">XPage新标签页是一款美观又强大的浏览器起始页，它不仅可以美化您的新标签页，还提供了丰富的实用功能，让您的浏览体验更加高效。</p>
                  <p>与其他大部分新标签页不同，XPage提供丝滑的自由布局，组件都可以任意拖拽和放置；强大的搜索功能也能让您快人一步搜寻到信息；还有超多个性化配置选项。</p>
                  <p>千人千面，无论您是追求极简的美观，还是极致的效率，XPage都能满足您的需求。</p>
                </div>
                <div class="mb-8 space-y-4" v-else>
                  <p class="text-lg">柚木新标签页是一款专注于隐私保护的浏览器起始页。它采用轻量级设计，不会占用过多系统资源，同时提供了优雅的界面和实用的功能。</p>
                  <p>柚木永久承诺：不会跟踪您的浏览习惯，不收集您的个人行为和数据，包括您的搜索记录、收藏网页，等等，充分尊重您的隐私，您几乎可以把柚木当做一个单机版的起始页使用。</p>
                  <p>选择柚木，享受轻量、安全、美观的浏览体验。</p>
                </div>
                <!-- 特性列表 -->
                <div v-if="activeProduct === 'xpage'" class="mb-6">
                  <h3 class="text-lg font-semibold mb-4">主要特性</h3>
                  <ul class="space-y-3">
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>永久免费</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>独创自由布局，组件可任意拖放，超级丝滑</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>超强搜索引擎集合，效率拉满</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>自定义程度极高，打造个性化起始页</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>超多壁纸，同时支持自定义动态静态壁纸</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>管理常用网站，高清图标（持续更新扩充）</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>三十余种零件，自由选择使用</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>支持多设备登录同步数据</span>
                    </li>
                  </ul>
                </div>
                <div v-else class="mb-6">
                  <h3 class="text-lg font-semibold mb-4">主要特性</h3>
                  <ul class="space-y-3">
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>永久免费</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>隐私程度极高</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>轻量性能优异</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>界面美观</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>超一千张内置壁纸</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>支持自定义动态静态壁纸</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>管理常用网站，高清图标（持续更新扩充）</span>
                    </li>
                    <li class="flex items-center">
                      <check-one class="mr-1" theme="filled" size="20" fill="#00C8B3" :strokeWidth="5"/>
                      <span>支持中英文切换</span>
                    </li>
                  </ul>
                </div>
                <!-- 按钮 -->
                <div class="flex flex-wrap gap-4">
                  <a
                    @click="goToProduct"
                    :class="[isDarkValue ? 'bg-gray-300 hover:bg-white text-zinc-700' : '']"
                    class="px-6 py-3 font-bold rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center select-none cursor-pointer"
                  >
                    获取
                  </a>
                </div>
              </div>
              <!-- 产品展示图 -->
              <div
                :class="[isDarkValue ? 'bg-gray-900' : '']"
                class="relative p-6 md:p-10 flex items-center justify-center overflow-hidden"
              >
                <!-- 装饰元素 -->
                <div class="absolute top-0 right-0 w-64 h-64 bg-primary/5 dark:bg-dark-primary/5 rounded-full -mr-32 -mt-32"></div>
                <div class="absolute bottom-0 left-0 w-48 h-48 bg-secondary/5 dark:bg-dark-secondary/5 rounded-full -ml-24 -mb-24"></div>
                <!-- 产品截图 -->
                <div class="relative z-10 w-full max-w-md mx-auto">
                  <!-- 设备框架 -->
                  <div class="relative bg-black rounded-2xl overflow-hidden shadow-2xl animate-float">
                    <!-- 屏幕内容 -->
                    <div class="relative pt-[56.25%] overflow-hidden">
                      <!-- <video v-if="activeProduct === 'xpage'" :controls="false" muted autoplay loop draggable="false" alt="XPage新标签页" class="absolute inset-0 w-full h-full object-cover" src="/videos/video.mp4" /> -->
                      <img v-if="activeProduct === 'xpage'" draggable="false" class="absolute inset-0 w-full h-full object-cover" alt="柚木新标签页" src="https://pic1.imgdb.cn/item/695a28a9f837d035564b983b.png" />
                      <img v-else draggable="false" class="absolute inset-0 w-full h-full object-cover" alt="柚木新标签页" src="https://pic1.imgdb.cn/item/695a2655f837d035564b8fc5.png" />
                      <!-- 动画覆盖层 -->
                      <!-- <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div> -->
                    </div>
                    <!-- 设备底部 -->
                    <div class="h-10 bg-gray-900 flex items-center justify-center">
                      <div class="w-16 h-4 bg-gray-800 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- 产品获取 -->
        <div class="mt-20">
          <h2 id="getProduct" :class="[isDarkValue ? 'text-white' : 'text-gray-600']" class="text-2xl md:text-3xl font-bold text-center mb-12">产品获取</h2>
          <div :class="[isDarkValue ? 'bg-gray-800 text-white border-gray-700' : 'bg-zinc-200/30']" class="rounded-xl shadow-lg p-6 md:p-10 border border-gray-200 overflow-x-auto">
            <table class="w-full min-w-160 rounded-3xl overflow-hidden">
              <thead>
                <tr
                  :class="[isDarkValue ? 'border-gray-700 hover:hover:bg-white0' : 'border-gray-200']"
                  class="border-b transition-colors"
                >
                  <th class="text-left py-4 px-6 font-semibold">平台</th>
                  <th class="text-left py-4 px-6 font-semibold text-primary dark:text-dark-primary">XPage新标签页</th>
                  <th class="text-left py-4 px-6 font-semibold text-secondary dark:text-dark-secondary">柚木新标签页</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  :class="[isDarkValue ? 'border-gray-700 hover:hover:bg-white0' : 'border-gray-200 hover:bg-white']"
                  class="border-b transition-colors"
                >
                  <td class="text-left py-4 px-6">Edge扩展商店</td>
                  <td class="py-4 px-6">
                    <check-one
                      @click="goToLink('https://microsoftedge.microsoft.com/addons/detail/xpage%E6%96%B0%E6%A0%87%E7%AD%BE%E9%A1%B5/hojfipinkmjopjnpnkaajchockflhbgl?hl=zh-CN')"
                      class="cursor-pointer transition-all duration-300 opacity-50 hover:opacity-100"
                      theme="filled"
                      size="25"
                      fill="#00C8B3"
                      :strokeWidth="5"
                    />
                  </td>
                  <td class="py-4 px-6">
                    <check-one
                      @click="goToLink('https://microsoftedge.microsoft.com/addons/detail/%E6%9F%9A%E6%9C%A8%E6%96%B0%E6%A0%87%E7%AD%BE%E9%A1%B5/blmbofmhhclndhilihbjdikieldjonon?hl=zh-CN')"
                      class="cursor-pointer transition-all duration-300 opacity-50 hover:opacity-100"
                      theme="filled"
                      size="25"
                      fill="#00C8B3"
                      :strokeWidth="5"
                    />
                  </td>
                </tr>
                <tr
                  :class="[isDarkValue ? 'border-gray-700 hover:hover:bg-white0' : 'hover:bg-white border-gray-200']"
                  class="border-b transition-colors"
                >
                  <td class="text-left py-4 px-6">Chrome扩展商店</td>
                  <td class="py-4 px-6">
                    <check-one
                      @click="goToLink('https://chromewebstore.google.com/detail/xpage%E6%96%B0%E6%A0%87%E7%AD%BE%E9%A1%B5/cbifjfhoajilimfkgoacbgpaepolcnib?hl=zh-CN&utm_source=ext_sidebar')"
                      class="cursor-pointer transition-all duration-300 opacity-50 hover:opacity-100"
                      theme="filled"
                      size="25"
                      fill="#00C8B3"
                      :strokeWidth="5"
                    />
                  </td>
                  <td class="py-4 px-6">
                    <check-one
                      @click="goToLink('https://chromewebstore.google.com/detail/%E6%9F%9A%E6%9C%A8%E6%96%B0%E6%A0%87%E7%AD%BE%E9%A1%B5/gfdndphmfabpoboabgcaflnajdhemhhh?hl=zh-CN&utm_source=ext_sidebar')"
                      class="cursor-pointer transition-all duration-300 opacity-50 hover:opacity-100"
                      theme="filled"
                      size="25"
                      fill="#00C8B3"
                      :strokeWidth="5"
                    />
                  </td>
                </tr>
                <tr
                  :class="[isDarkValue ? 'border-gray-700 hover:hover:bg-white0' : 'hover:bg-white border-gray-200']"
                  class="border-b transition-colors"
                >
                  <td class="text-left py-4 px-6">Firefox扩展商店</td>
                  <td class="py-4 px-6">
                    <check-one
                      @click="goToLink('https://addons.mozilla.org/zh-CN/firefox/addon/xpage%E6%96%B0%E6%A0%87%E7%AD%BE%E9%A1%B5/?utm_source=addons.mozilla.org&utm_medium=referral&utm_content=search')"
                      class="cursor-pointer transition-all duration-300 opacity-50 hover:opacity-100"
                      theme="filled"
                      size="25"
                      fill="#00C8B3"
                      :strokeWidth="5"
                    />
                  </td>
                  <td class="py-4 px-6">
                    <check-one
                      @click="goToLink('https://addons.mozilla.org/zh-CN/firefox/addon/%E6%9F%9A%E6%9C%A8%E6%96%B0%E6%A0%87%E7%AD%BE%E9%A1%B5/?utm_source=addons.mozilla.org&utm_medium=referral&utm_content=search')"
                      class="cursor-pointer transition-all duration-300 opacity-50 hover:opacity-100"
                      theme="filled"
                      size="25"
                      fill="#00C8B3"
                      :strokeWidth="5"
                    />
                  </td>
                </tr>
                <tr
                  :class="[isDarkValue ? 'border-gray-700 hover:hover:bg-white0' : 'hover:bg-white border-gray-200']"
                  class="border-b transition-colors"
                >
                  <td class="text-left py-4 px-6">360极速扩展商店</td>
                  <td class="py-4 px-6">
                    <check-one
                      @click="goToLink('https://ext.se.360.cn/#/extension-detail?id=lkblnpapiochdhncgjcfofaacakkoghm')"
                      class="cursor-pointer transition-all duration-300 opacity-50 hover:opacity-100"
                      theme="filled"
                      size="25"
                      fill="#00C8B3"
                      :strokeWidth="5"
                    />
                  </td>
                  <td class="py-4 px-6">
                    <check-one
                      @click="goToLink('https://ext.se.360.cn/#/extension-detail?id=cphmfmhiifdjghijgmammadcnelkgmim')"
                      class="cursor-pointer transition-all duration-300 opacity-50 hover:opacity-100"
                      theme="filled"
                      size="25"
                      fill="#00C8B3"
                      :strokeWidth="5"
                    />
                  </td>
                </tr>
                <tr
                  :class="[isDarkValue ? 'border-gray-700 hover:hover:bg-white0' : 'hover:bg-white border-gray-200']"
                  class="border-b transition-colors"
                >
                  <td class="text-left py-4 px-6">网页版</td>
                  <td class="py-4 px-6">
                    <check-one
                      @click="goToLink('https://xpagecn.com')"
                      class="cursor-pointer transition-all duration-300 opacity-50 hover:opacity-100"
                      theme="filled"
                      size="25"
                      fill="#00C8B3"
                      :strokeWidth="5"
                    />
                  </td>
                  <td class="py-4 px-6">
                    <check-one
                      @click="goToLink('https://xpagecn.com/yomu')"
                      class="cursor-pointer transition-all duration-300 opacity-50 hover:opacity-100"
                      theme="filled"
                      size="25"
                      fill="#00C8B3"
                      :strokeWidth="5"
                    />
                  </td>
                </tr>
                <tr
                  :class="[isDarkValue ? 'border-gray-700 hover:hover:bg-white0' : 'hover:bg-white border-gray-200']"
                  class="border-b transition-colors"
                >
                  <td class="text-left py-4 px-6">移动端网页（需手机平板访问）</td>
                  <td class="py-4 px-6">
                    <check-one
                      @click="goToLink('https://xpagecn.com/m/site')"
                      class="cursor-pointer transition-all duration-300 opacity-50 hover:opacity-100"
                      theme="filled"
                      size="25"
                      fill="#00C8B3"
                      :strokeWidth="5"
                    />
                  </td>
                  <td class="py-4 px-6">
                    <check-one
                      @click="goToLink('https://xpagecn.com/yomu')"
                      class="cursor-pointer transition-all duration-300 opacity-50 hover:opacity-100"
                      theme="filled"
                      size="25"
                      fill="#00C8B3"
                      :strokeWidth="5"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>

    <!-- 页脚 -->
    <footer
      :class="[isDarkValue ? 'text-white bg-gray-900 border-t-gray-700' : 'text-black border-t-gray-300/80']"
      class="text-xs h-17.5 border-t flex flex-col items-center justify-center"
    >
      <div class="flex items-center leading-5 h-5">
        <a class="mr-3" target="_blank" href="https://space.bilibili.com/3493114666813918">联系我们</a>
        <router-link :to=" activeProduct === 'xpage' ? '/privacy' : 'yomuPrivacy'">
          <p class="mr-3">隐私政策</p>
        </router-link>
        <div class="copyright-pc">Copyright©2025 XPage</div>
      </div>
      <div class="flex items-center leading-5 h-5">
        <img alt="XPage" draggable="false" class="mr-2 police" :src="Police" width="15" />
        <a href="https://beian.mps.gov.cn/#/query/webSearch?code=34082502000170\" class="mr-2 relative top-[0.5px] police-text" rel="noreferrer" target="_blank\">皖公网安备34082502000170</a>
        <a href="https://beian.miit.gov.cn/" target="_blank" class="mr-2 text-xs relative top-[0.5px]">皖ICP备2023028659号-1</a>
        <div class="hidden copyright-mobile">Copyright©2025 XPage</div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.glass {
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

@layer utilities {
  .content-auto {
    content-visibility: auto;
  }
  .bg-grid {
    background-size: 40px 40px;
    background-image:
      linear-gradient(to right, rgba(22, 93, 255, 0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(22, 93, 255, 0.05) 1px, transparent 1px);
  }
  .bg-grid-dark {
    background-size: 40px 40px;
    background-image:
      linear-gradient(to right, rgba(59, 130, 246, 0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(59, 130, 246, 0.05) 1px, transparent 1px);
  }


  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
}

@media (min-width: 1024px) {
  footer {
    padding: 0px 60px;
    flex-direction: row;
    justify-content: space-between!important;
  }
}
</style>