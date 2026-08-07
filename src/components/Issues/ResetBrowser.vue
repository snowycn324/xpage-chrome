<script lang="ts" setup>
  function goToXPageEdge() {
    window.open("https://microsoftedge.microsoft.com/addons/detail/xpage%E6%96%B0%E6%A0%AE%E7%AD%BE%E9%A1%B5/hojfipinkmjopjnpnkaajchockflhbgl?hl=zh-CN", "_blank", 'noopener,noreferrer');
  }
</script>

<template>
  <!-- 容器 -->
  <div>
    <!-- 标题 -->
    <div class="mb-8 text-center">
      <h2 class="text-2xl font-bold bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">
        XPage 新标签页数据重置问题
      </h2>
      <p class="mt-2">
        正常情况下，xpage的数据都不会被重置。此问题在 Microsoft Edge 浏览器中较为常见，以下是原因分析与解决方案。
      </p>
    </div>

    <!-- 原因分析部分 -->
    <section class="mb-10">
      <div class="flex items-center mb-4 pb-2 border-b border-gray-300">
        <div class="h-1 w-12 bg-red-500 rounded-full mr-3"></div>
        <h3 class="text-xl font-semibold text-gray-800">原因分析</h3>
      </div>
      <div class="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
        <p class="text-gray-700 mb-4">
          XPage 的数据存储依赖于浏览器的本地存储。数据被重置的根本原因是
          <span class="font-semibold text-red-600">浏览器的本地存储丢失</span>。
        </p>
        <div>
          <p class="text-gray-700 mb-2">导致本地存储丢失的常见原因有：</p>
          <ul class="space-y-2">
            <li class="flex items-start">
              <span class="text-red-500 font-bold mr-2">•</span>
              <span class="text-rose-500">1. Edge 浏览器本身存在的 Bug。</span>
            </li>
            <li class="flex items-start">
              <span class="text-red-500 font-bold mr-2">•</span>
              <span class="text-gray-700">2. Edge 浏览器的设置或安全软件设置问题（例如：自动清除浏览数据）。</span>
            </li>
            <li class="flex items-start">
              <span class="text-red-500 font-bold mr-2">•</span>
              <span class="text-gray-700">3. 用户有意或无意清空了浏览器缓存或扩展数据。</span>
            </li>
            <li class="flex items-start">
              <span class="text-red-500 font-bold mr-2">•</span>
              <span class="text-gray-700">4. 使用了某些小众浏览器。这种浏览器自身bug较多，无法解决。请更换至Chrome或Edge。</span>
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
            <strong>更新浏览器：</strong>首先，请尝试将您的 Edge 浏览器更新到最新版本。如果问题依旧存在，则尝试下一步。
          </li>
          <li class="text-gray-700">
            <strong>创建新配置文件：</strong>按照以下步骤操作，以创建一个隔离的配置文件来尝试修复问题：
            <ul class="mt-3 p-4 bg-amber-50 rounded-lg border border-amber-200 space-y-2">
              <li class="flex items-start">
                <span class="text-amber-600 font-bold mr-2">a.</span>
                <span class="text-gray-700">点击 Edge 浏览器右上角的用户头像，然后点击弹出框中的 <span class="font-semibold text-green-600">设置新配置文件->个人</span>。</span>
              </li>
              <li class="flex items-start">
                <span class="text-amber-600 font-bold mr-2">b.</span>
                <span class="text-gray-700">继续点击 <span class="font-semibold text-green-600">添加</span>。</span>
              </li>
              <li class="flex items-start">
                <span class="text-amber-600 font-bold mr-2">c.</span>
                <span class="text-gray-700">选择 <span class="font-semibold text-green-600">在不使用你的数据情况下使用</span>。</span>
              </li>
              <li class="flex items-start">
                <span class="text-amber-600 font-bold mr-2">d.</span>
                <span class="text-gray-700">点击 <span class="font-semibold text-green-600">确认并开始浏览</span>，然后按照提示完成设置。</span>
              </li>
              <li class="flex items-start">
                <span class="text-amber-600 font-bold mr-2">e.</span>
                <span class="text-gray-700">在新配置文件中，重新安装
                  <span class="text-blue-600 cursor-pointer underline hover:text-blue-800 transition-colors duration-200" @click="goToXPageEdge">
                    XPage 新标签页
                  </span>。
                </span>
              </li>
              <li class="flex items-start">
                <span class="text-amber-600 font-bold mr-2">f.</span>
                <span class="text-gray-700">测试 XPage 是否能正常运行并保存数据。</span>
              </li>
            </ul>
          </li>
          <li class="text-gray-700">
            <strong>检查浏览器设置：</strong>进入 Edge 设置 (<code class="bg-gray-100 text-gray-800 px-1 py-0.5 rounded text-sm font-mono">... > 设置</code>)，
            在 <code class="bg-gray-100 text-gray-800 px-1 py-0.5 rounded text-sm font-mono">隐私、搜索和服务</code> 部分，
            确保 <span class="font-semibold text-green-600">"关闭 Microsoft Edge 时清除浏览数据"</span> 选项是 <span class="text-red-600">关闭</span> 的。
          </li>
          <li class="text-gray-700">
            <strong>检查安全软件：</strong>检查您安装的第三方安全软件（如杀毒软件、系统优化工具），确认它们没有启用定时清理浏览器缓存或扩展数据的功能。
          </li>
          <li class="text-gray-700">
            <strong>回忆操作历史：</strong>回想一下最近是否手动清空过浏览器缓存、Cookie 或扩展数据。
          </li>
        </ol>
      </div>
    </section>
  </div>
</template>