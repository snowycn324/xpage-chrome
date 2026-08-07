<script lang="ts" setup>
function goToFix() {
  window.open("https://www.baidu.com/s?wd=Edge%E7%94%B1%E7%BB%84%E7%BB%87%E6%8E%A7%E5%88%B6&tn=15007414_24_dg", "_blank", 'noopener,noreferrer');
}
</script>

<template>
  <!-- 容器 -->
  <div>
    <!-- 标题 -->
    <div class="mb-8 text-center">
      <h2 class="text-2xl font-bold">
        XPage 新标签页设置浏览器首页问题
      </h2>
      <p class="mt-2">
        正常情况下，xpage新标签页在安装和启用后，会自动成为浏览器的首页。
      </p>
    </div>

    <!-- 原因分析部分 -->
    <section class="mb-10">
      <div class="flex items-center mb-4 pb-2 border-b border-gray-300">
        <div class="h-1 w-12 bg-red-500 rounded-full mr-3"></div>
        <h3 class="text-xl font-semibold text-gray-800">原因分析</h3>
      </div>
      <div class="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
        <div>
          <p class="text-gray-700 mb-2">导致xpage不是浏览器首页的常见原因有：</p>
          <ul class="space-y-2">
            <li class="flex items-start">
              <span class="text-red-500 font-bold mr-2">•</span>
              <span class="text-gray-700">1. Edge 浏览器设置问题。</span>
            </li>
            <li class="flex items-start">
              <span class="text-red-500 font-bold mr-2">•</span>
              <span class="text-gray-700">2. 安全软件设置问题。</span>
            </li>
            <li class="flex items-start">
              <span class="text-red-500 font-bold mr-2">•</span>
              <span class="text-gray-700">3. 浏览器被劫持，显示<span class="font-semibold text-red-600">由你的组织管理</span>或<span class="font-semibold text-red-600">您的组织浏览器已托管</span>。</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 解决方案部分 -->
    <section>
      <div class="flex items-center mb-4 pb-2 border-b border-gray-300">
        <div class="h-1 w-12 bg-green-500 rounded-full mr-3"></div>
        <h3 class="text-xl font-semibold text-gray-800">解决方案</h3>
      </div>
      <div class="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
        <ol class="list-decimal list-inside space-y-4">
          <li class="text-gray-700">
            <strong>更新浏览器：</strong>首先，请尝试将您的 Edge 浏览器更新到最新版本。
          </li>
          <li class="text-gray-700">
            <strong>检查Edge的首页设置：</strong>按照以下步骤操作：
            <ul class="mt-3 p-4 bg-amber-50 rounded-lg border border-amber-200 space-y-2">
              <li class="flex items-start">
                <span class="text-amber-600 font-bold mr-2">a.</span>
                <span class="text-gray-700">点击 Edge 浏览器右上角的三个点，点击<span class="font-semibold">扩展</span>，<span class="font-semibold">管理扩展</span>，找到并打开XPage新标签页的<span class="font-semibold">开关</span>。</span>
              </li>
              <li class="flex items-start">
                <span class="text-amber-600 font-bold mr-2">b.</span>
                <span class="text-gray-700">点击 Edge 浏览器右上角的三个点，点击<span class="font-semibold">设置</span>。找到<span class="font-semibold">启动、主页和新建选项卡页</span>。</span>
              </li>
              <li class="flex items-start">
                <span class="text-amber-600 font-bold mr-2">c.</span>
                <span class="text-gray-700">选择<span class="font-semibold">启动时</span> <span class="font-semibold text-green-600">打开新标签页</span>。</span>
              </li>
              <li class="flex items-start">
                <span class="text-amber-600 font-bold mr-2">d.</span>
                <span class="text-gray-700">检查<span class="font-semibold">新标签页</span>中，<span class="font-semibold">XPage新标签页</span> 正在<span class="font-semibold text-green-600">控制新的标签页是打开状态</span>。</span>
              </li>
            </ul>
          </li>
          <li class="text-gray-700">
            <strong>检查安全软件：</strong>检查您安装的第三方安全软件（如电脑管家、杀毒软件、系统优化工具等等），确认它们没有启用<span class="font-semibold">浏览器保护</span>、<span class="font-semibold">浏览器主页保护</span>等功能。
          </li>
          <li class="text-gray-700">
            <strong>由你的组织管理：</strong>如果您的Edge显示<span class="font-semibold text-red-600">由你的组织管理</span>或<span class="font-semibold text-red-600">您的组织浏览器已托管</span>，您需要判断是否符合预期。如果是单位或者组织的电脑，那可能需要联系您的IT管理员解决。如果不符合预期（例如您重新安装过系统），那么您的浏览器可能被恶意劫持了。您可以<span class="text-blue-600 cursor-pointer underline hover:text-blue-800 transition-colors duration-200" @click="goToFix">点击这里</span>来尝试按照步骤修复问题。
          </li>
        </ol>
      </div>
    </section>
  </div>
</template>