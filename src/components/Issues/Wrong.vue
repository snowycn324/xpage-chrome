<script lang="ts" setup>
  function goToXPageEdge() {
    window.open("https://microsoftedge.microsoft.com/addons/detail/xpage%E6%96%B0%E6%A0%AE%E7%AD%BE%E9%A1%B5/hojfipinkmjopjnpnkaajchockflhbgl?hl=zh-CN", "_blank", 'noopener,noreferrer');
  }
</script>

<template>
  <div>
    <p>
      如果您的XPage出现了严重的异常，例如无法打开，搜索框卡片元素位置完全错乱，那么您的本地数据已经发生了严重的错误。
    </p>
    <p>
      您需要重新安装
      <span class="text-blue-600 cursor-pointer underline hover:text-blue-800 transition-colors duration-200" @click="goToXPageEdge">
        XPage 新标签页
      </span>。
    </p>
  </div>
</template>