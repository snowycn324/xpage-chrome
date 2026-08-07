import { useDark } from '@vueuse/core';
import { defineStore } from 'pinia'
import { onBeforeMount, onMounted, ref, type Ref } from 'vue';

export const useGlobalStore = defineStore('global', () => {
  function detectDeviceType() {
    const ua = navigator.userAgent;
    const isMobileUserAgent = /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    const isMobileScreenSize = window.screen.width <= 768;
    const isMobileTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    return isMobileUserAgent || isMobileScreenSize || isMobileTouch ? 'Mobile' : 'PC';
  }

  const isMobile = ref<boolean>(true);

  onBeforeMount(() => {
    isMobile.value = detectDeviceType() === "Mobile";
  })

  const isDark = useDark()
  const isDarkValue = ref(false)

  // 切换深色模式
  const toggleDarkMode = () => {
    isDarkValue.value = !isDarkValue.value;
  };

  // 客户端挂载后更新状态
  onMounted(() => {
    isDarkValue.value = isDark.value
  })

  // 产品类型
  type Product = 'xpage' | 'yomu';

  // 状态管理
  const activeProduct: Ref<Product> = ref('xpage');

  return {
    isMobile,
    isDarkValue,
    toggleDarkMode,
    activeProduct,
  }
})
