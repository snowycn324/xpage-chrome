<script lang="ts" setup>
  function goToMobile() {
    window.open("https://xpagecn.com", "_blank");
  }
</script>

<template>
  <section>
    <p>
      XPage新标签页只有网页版的移动端。目前没有浏览器扩展板。
    </p>
    <p>
      您可以通过手机浏览器输入<span @click="goToMobile" class="text-blue-500 underline cursor-pointer">https://xpagecn.com</span>进行访问。
    </p>
    <p>
      请注意，xpage的移动端和PC端数据是不互通的。
    </p>
  </section>
</template>