<script lang="ts" setup>
import { ArrowLeft } from '@icon-park/vue-next';
import { useGlobalStore } from '../stores/global';
import { storeToRefs } from 'pinia';
import { onMounted } from 'vue';

const globalStore = useGlobalStore();
const { isDarkValue } = storeToRefs(globalStore);

onMounted(() => {
  setTimeout(() => {
    window.open("https://xpagecn.com/info/yomuPrivacy", "_self");
  }, 1000);
});
</script>

<template>
  <div :class="[isDarkValue ? 'bg-gray-900 text-white' : 'bg-white text-zinc-700']">
    <div class="py-10 px-4 md:px-6 max-w-4xl mx-auto">
      <!-- 头部导航和标题 -->
      <div class="flex items-center mb-8">
        <router-link to="/" class="flex items-center">
          <ArrowLeft
            theme="outline"
            size="30"
            :fill="isDarkValue ? '#f0f0f0' : '#5a5a49'"
            class="cursor-pointer transition-all duration-300 hover:scale-110"
            :strokeWidth="2"
          />
          <span class="ml-3 text-lg font-medium">返回首页</span>
        </router-link>
      </div>

      <!-- 页面标题 -->
      <div class="mb-8">
        <h1 class="font-bold text-[clamp(1.75rem,4vw,2.5rem)]">柚木 隐私政策</h1>
        <p class="mt-2">更新于：2025-12-19 00:01</p>
        <p class="text-red-600 mt-2">请认真阅读柚木的隐私政策，只有同意该政策，您才能继续使用柚木；如不同意，烦请立即停止使用。</p>
      </div>
      <!-- 隐私政策内容 -->
      <div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 md:p-8 transition-all duration-300">
        <p class="mb-6 text-gray-700 dark:text-gray-300 leading-relaxed">
          感谢您使用 柚木 浏览器扩展程序（以下简称"我们"或"本扩展"）。请在使用本扩展之前仔细阅读本隐私政策。保护用户的隐私数据是我们一项重大责任，本隐私协议旨在帮助您了解我们收集哪些信息，收集信息的原因，以及如何管理您的信息。使用本扩展即表示您同意我们按照本隐私政策处理您的信息。
        </p>

        <!-- 新增定义章节（合规必需） -->
        <section class="mb-10">
          <h2 class="font-bold text-2xl mb-4 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">定义</h2>
          <ul class="space-y-3 text-gray-700 dark:text-gray-300">
            <li><strong>个人信息</strong>：指以电子或者其他方式记录的与已识别或者可识别的自然人有关的各种信息，不包括匿名化处理后的信息（如您的设备基础信息、个性化设置数据等）。</li>
            <li><strong>必要信息</strong>：指为实现本扩展核心功能（故障排查、安全防御）所必需收集的信息，包括设备UUID、核心个性化配置数据。</li>
            <li><strong>匿名化数据</strong>：指无法识别特定自然人、且不能复原的信息（如匿名化的设备类型统计、第三方点击次数总量）。</li>
            <li><strong>全局渠道标识</strong>：指由商业合作平台（如搜索引擎、电商平台等）分配给柚木的<strong>统一来源标识</strong>，所有通过柚木访问该平台的用户均共用同一标识，仅用于合作平台向柚木结算整体CPC/CPS等方式的收益（包括电商快捷入口、搜索链接等场景），<strong>与用户个体无任何关联，不包含任何用户个人信息</strong>。</li>
            <!-- 新增UUID定义 -->
            <li><strong>设备UUID</strong>：指为本扩展每台安装设备生成的匿名唯一标识，基于浏览器类型及版本、操作系统及版本、浏览器内核及版本、屏幕分辨率、屏幕横竖屏状态、UA信息生成，仅用于故障排查、安全防御。</li>
          </ul>
        </section>

        <!-- 隐私政策各部分内容 -->
        <section class="mb-10">
          <h2 class="font-bold text-2xl mb-4 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">我们为何会收集信息</h2>
          <ul class="space-y-3 text-gray-700 dark:text-gray-300">
            <li class="flex items-start">
              <i class="fa fa-check-circle text-blue-500 mt-1 mr-3"></i>
              <span>帮助我们记录分析在不同设备、软件环境下本扩展可能产生的故障，不断改进产品和服务的质量，保障用户能够更好地使用它们。</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-check-circle text-blue-500 mt-1 mr-3"></i>
              <span>帮助提高服务的安全性和可靠性，拦截未知设备的非法攻击（通过设备UUID认证识别合法安装的扩展实例）。</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-check-circle text-blue-500 mt-1 mr-3"></i>
              <span>在不影响用户产品体验的情况下，分析本扩展的匿名化使用数据，帮助本扩展更好地改进产品、提升服务；同时通过合作平台分配的<strong>全局渠道标识</strong>完成整体CPC/CPS等方式的收益结算（包括电商平台快捷入口、搜索链接等场景），以维持本扩展的免费运营，该标识与用户个体无任何关联；<strong>图标链接可手动修改，修改时可自主选择是否添加推广标识；搜索链接不可手动修改，默认包含推广标识，不影响搜索结果与使用体验</strong>。</span>
            </li>
          </ul>
        </section>

        <section class="mb-10">
          <h2 class="font-bold text-2xl mb-4 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">收集的信息</h2>
          <p class="mb-4 text-gray-700 dark:text-gray-300">我们遵循“最小必要”原则收集信息，仅收集为实现服务所必需的信息，<strong>不搜集任何与用户个体相关的商业化数据，也不通过渠道标识区分用户</strong>，具体如下：</p>

          <h3 class="font-bold text-xl mb-3 text-gray-800 dark:text-gray-200">一、必要信息（核心功能必需）</h3>
          <ul class="space-y-3 text-gray-700 dark:text-gray-300 mb-6">
            <!-- 补充UUID相关内容 -->
            <li class="flex items-start">
              <i class="fa fa-history text-blue-500 mt-1 mr-3"></i>
              <span>设备基础信息：浏览器类型、操作系统版本、浏览器内核及版本、屏幕分辨率、屏幕横竖屏状态、UA、扩展安装ID（匿名化），以上信息用于生成设备UUID，仅为故障排查、安全防护所需，<strong>未登录状态下仅本地/服务器匿名化存储，不关联个人身份，日志数据保留1年，到期自动删除</strong></span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-database text-blue-500 mt-1 mr-3"></i>
              <span>本地个性化数据：您在本扩展内设置的全局配置、搜索引擎偏好、安装的图标外链配置等，仅存储在您的本地浏览器中，用于实现个性化展示功能，我们不会收集或上传该类数据至服务器。</span>
            </li>
          </ul>

          <h3 class="font-bold text-xl mb-3 text-gray-800 dark:text-gray-200">三、匿名化数据（无个人关联）</h3>
          <ul class="space-y-3 text-gray-700 dark:text-gray-300 mb-6">
            <li class="flex items-start">
              <i class="fa fa-database text-blue-500 mt-1 mr-3"></i>
              <span>匿名化点击统计：第三方商业伙伴入口的点击次数（仅总量统计），用于优化扩展功能。特别强调：除点击次数外，我们绝不会搜集您的任何其他数据，包括但不限于搜索记录、第三方网站cookie、点击时间、访问内容等隐私数据。</span>
            </li>
          </ul>

          <h3 class="font-bold text-xl mb-3 text-gray-800 dark:text-gray-200">三、关于商业化收益的特别说明</h3>
          <ul class="space-y-3 text-gray-700 dark:text-gray-300">
            <li class="flex items-start">
              <i class="fa fa-info-circle text-blue-500 mt-1 mr-3"></i>
              <span>本扩展的CPC/CPS等方式的商业化收益，由合作平台通过<strong>全局渠道标识</strong>进行整体结算，该标识为柚木的统一来源标记，<strong>所有用户共用同一标识，无法区分任何具体用户</strong>，我们不搜集、不存储任何用户的商业化行为数据（如搜索关键词、点击内容、消费订单等），也无法通过该标识获取任何用户个人信息。</span>
            </li>
          </ul>
        </section>

        <section class="mb-10">
          <h2 class="font-bold text-2xl mb-4 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">信息的使用和管理</h2>
          <ul class="space-y-3 text-gray-700 dark:text-gray-300">
            <li class="flex items-start">
              <i class="fa fa-cog text-blue-500 mt-1 mr-3"></i>
              <span>提供、维护和改进本服务，排查并修复技术故障。</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-envelope text-blue-500 mt-1 mr-3"></i>
              <span>向您发送相关的通知、更新和服务信息（仅在您允许的范围内）。</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-star text-blue-500 mt-1 mr-3"></i>
              <span>基于本地存储的个性化数据，优化您的使用体验（如展示您偏好的搜索引擎）。</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-bar-chart text-blue-500 mt-1 mr-3"></i>
              <span>分析匿名化的使用趋势数据，改进我们的服务（不涉及任何个人信息）；不参与任何商业化行为数据的搜集和分析，也不通过全局渠道标识关联用户个体。</span>
            </li>
          </ul>
        </section>

        <section class="mb-10">
          <h2 class="font-bold text-2xl mb-4 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">信息的分享</h2>
          <p class="mb-4 text-gray-700 dark:text-gray-300">我们不会将您的任何个人信息出售、交易或转让给第三方。仅在以下场景涉及与合作平台的交互（无任何用户个体信息传递）：</p>
          <ul class="space-y-3 text-gray-700 dark:text-gray-300">
            <li class="flex items-start">
              <i class="fa fa-gavel text-blue-500 mt-1 mr-3"></i>
              <span>满足任何适用的法律、法规，法律程序或可执行的政府要求（仅提供必要的匿名化数据）。</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-search text-blue-500 mt-1 mr-3"></i>
              <span>根据适用的服务条款，对潜在违规行为进行的调查（仅使用匿名化数据）。</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-shield text-blue-500 mt-1 mr-3"></i>
              <span>检测、防止或以其他方式解决欺诈，安全或技术问题。</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-gavel text-blue-500 mt-1 mr-3"></i>
              <span>当法律要求时（仅提供合规范围内的信息）。</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-balance-scale text-blue-500 mt-1 mr-3"></i>
              <span>为了保护我们的权利、财产或安全，或履行法律义务。</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-handshake-o text-blue-500 mt-1 mr-3"></i>
              <span>用户通过本扩展访问合作平台时，自动携带柚木的<strong>全局渠道标识</strong>（无任何用户信息），用于合作平台统计整体来源流量并结算收益，我们不向合作平台传递任何用户个人信息。</span>
            </li>
          </ul>
        </section>

        <!-- 新增您的权利章节（合规必需） -->
        <section class="mb-10">
          <h2 class="font-bold text-2xl mb-4 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">您的权利</h2>
          <ul class="space-y-3 text-gray-700 dark:text-gray-300">
            <li class="flex items-start">
              <i class="fa fa-trash text-blue-500 mt-1 mr-3"></i>
              <span><strong>删除权</strong>：您可随时在浏览器扩展设置中清除本地存储的个性化数据（如搜索引擎设置、图标外链配置），操作后相关数据将立即从您的设备中删除。</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-question-circle text-blue-500 mt-1 mr-3"></i>
              <span><strong>咨询权</strong>：若您对信息收集、全局渠道标识及商业化收益模式有任何疑问，可发送邮件联系我们，我们将在15个工作日内回复您的咨询。</span>
            </li>
          </ul>
        </section>

        <section class="mb-10">
          <h2 class="font-bold text-2xl mb-4 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">数据安全</h2>
          <p class="mb-3 text-gray-700 dark:text-gray-300">
            我们采取多重安全措施保护您的信息：
          </p>
          <ul class="space-y-2 text-gray-700 dark:text-gray-300 mb-4">
            <li>1. 存储安全：所有个人信息仅存储在您的本地设备中，无服务器上传环节；匿名化数据采用脱敏存储，无法关联到具体个人。</li>
            <li>2. 传输安全：匿名化点击数据传输全程采用HTTPS加密，防止中途泄露；全局渠道标识仅用于合作平台结算，无用户信息传递。</li>
            <li>3. 应急处置：若发生数据安全事件，将立即采取补救措施，并在72小时内通知受影响用户（如需）。</li>
          </ul>
          <p class="mb-3 text-gray-700 dark:text-gray-300">
            尽管我们采取上述措施，但互联网传输和存储并非绝对安全，我们无法承诺信息的绝对安全，若因不可抗力、黑客攻击等非我方过错导致的信息泄露，我们将配合相关部门调查并尽力减少您的损失。
          </p>
          <p class="text-gray-700 dark:text-gray-300">
            本扩展包含第三方网站链接，我们不对第三方网站的隐私政策承担责任，建议您查看第三方的隐私条款；全局渠道标识由合作平台分配和管理，其相关规则请参考对应平台的隐私政策，该标识无用户个体关联。
          </p>
        </section>

        <section class="mb-10">
          <h2 class="font-bold text-2xl mb-4 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">隐私权更新</h2>
          <p class="text-gray-700 dark:text-gray-300">
            我们保留在任何时候更新本隐私政策的权利。隐私政策更新后，我们将通过扩展内弹窗方式提示您查阅变更内容；若涉及核心条款（如收集范围、使用目的变更，尤其是商业化数据相关规则变更），将再次获取您的明确同意。
          </p>
        </section>

        <section class="mb-10">
          <h2 class="font-bold text-2xl mb-4 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">您接受这些条款</h2>
          <p class="mb-3 text-gray-700 dark:text-gray-300">
            使用我们的产品及服务即表示您接受本协议。
          </p>
          <p class="mb-3 text-gray-700 dark:text-gray-300">
            如果您不同意本协议，请不要继续使用。
          </p>
          <p class="text-gray-700 dark:text-gray-300">您若在本协议变更发布后继续使用，将被视为您接受这些变更，并且同意变更后的协议。</p>
        </section>

        <section class="mb-10">
          <h2 class="font-bold text-2xl mb-4 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">法律适用与争议解决</h2>
          <p class="mb-3 text-gray-700 dark:text-gray-300">
            若您为中国境内用户，本协议的订立、履行、解释及争议解决均适用中华人民共和国法律（不含港澳台地区法律）；若您为境外用户，适用您经常居住地法律（但不得违反中国强制性规定）。
          </p>
          <p class="mb-3 text-gray-700 dark:text-gray-300">
            因本协议引起的任何争议，双方应首先通过友好协商解决；协商不成的，任何一方均可向【本扩展运营主体住所地江西省南昌市】有管辖权的人民法院提起诉讼。
          </p>
          <p class="text-gray-700 dark:text-gray-300">
            本协议遵循公平、平等原则制定，不存在排除您主要权利、加重您责任的无效条款；您签署或使用本扩展的行为，视为认可本协议的公允性。
          </p>
        </section>

        <section>
          <h2 class="font-bold text-2xl mb-4 text-gray-900 dark:text-white border-b pb-3 border-gray-200 dark:border-gray-700">联系我们</h2>
          <p class="text-gray-700 dark:text-gray-300">
            电子邮件：xpage2024@gmail.com。我们将在收到您的邮件后15个工作日内回复您的诉求，包括但不限于个人信息咨询、全局渠道标识及商业化收益模式咨询等。
          </p>
        </section>

        <div class="mt-10 text-center">
          <p class="text-gray-600 dark:text-gray-400">感谢您使用 柚木！</p>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
  .content-auto {
    content-visibility: auto;
  }
</style>