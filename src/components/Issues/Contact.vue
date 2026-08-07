<script lang="ts" setup>
  function goToBilibili() {
    window.open("https://space.bilibili.com/3493114666813918", "_blank");
  }
</script>

<template>
  <section>
    <p>
      您可以发送邮件至 xpage2024@gmail.com。
    </p>
    <p>
      也可以在B站搜索"<span @click="goToBilibili" class="text-blue-400 cursor-pointer">XPage新标签页超勇的</span>"，私信和评论都能看到。
    </p>
  </section>
</template>