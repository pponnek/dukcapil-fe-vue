<template>
  <USeparator :avatar="{
    src: '/img/logo-kab.png',
    loading: 'lazy',
    size: 'xl'
  }" class="mb-12" />

  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
    <!-- Card 1: Horizontal Big -->
    <div class="col-span-1 sm:col-span-2 lg:col-span-3">
      <UPageCard title="Hamenang Wajar Ismoyo, S.I.Kom" orientation="horizontal" spotlight
        spotlight-color="primary" class="hover:shadow-xl transition-shadow duration-300 rounded-lg overflow-hidden"
        :ui="{ title: 'text-lg font-bold' }">
        <template #description>
          <blockquote class="italic text-gray-600">
            Kami berharap hadirnya sistem e-Dukcapil online ini dapat mempermudah seluruh warga dalam mengurus
            administrasi kependudukan secara cepat,
            transparan, dan aman, sehingga pelayanan publik menjadi lebih efektif dan mendukung pembangunan daerah.
          </blockquote>
        </template>
        <div class="flex items-center justify-center p-4 rounded-lg">
          <img src="/img/bupati.png" alt="Tailwind CSS" class="h-52 w-auto object-contain scale-x-[-1]" />
        </div>
      </UPageCard>
    </div>

    <!-- Card 2 -->
    <div class="col-span-1 sm:col-span-2 lg:col-span-2">
      <UPageCard title="Nuxt Fonts" description="Seamless integration with Nuxt Fonts for optimized typography."
        icon="i-lucide-font" orientation="vertical"
        class="hover:shadow-lg transition-shadow duration-300 rounded-lg p-4" />
    </div>

    <!-- Card 3 -->
    <div class="col-span-1 sm:col-span-2 lg:col-span-2">
      <UPageCard title="Color Mode" description="Supports light/dark mode out of the box." icon="i-lucide-sun-moon"
        orientation="vertical" class="hover:shadow-lg transition-shadow duration-300 rounded-lg p-4" />
    </div>

    <!-- Card 4: Horizontal -->
    <div class="col-span-1 sm:col-span-2 lg:col-span-3">
      <UPageCard title="Benny Indra Ardhianto, S.E., M.B.A" orientation="horizontal" reverse spotlight
        spotlight-color="primary" class="hover:shadow-xl transition-shadow duration-300 rounded-lg overflow-hidden"
        :ui="{ title: 'text-lg font-bold' }">
        <template #description>
          <blockquote class="italic text-gray-600">
            Kami berharap hadirnya sistem e-Dukcapil online ini dapat mempermudah seluruh warga dalam mengurus
            administrasi kependudukan secara cepat, transparan, dan aman, sehingga pelayanan publik menjadi lebih
            efektif dan mendukung pembangunan daerah.
          </blockquote>
        </template>
        <div class="flex items-center justify-center p-4 rounded-lg">
          <img src="/img/wakil-bupati.png" alt="Icon Library" class="h-52 w-auto object-contain scale-x-[-1]" />
        </div>
      </UPageCard>
    </div>
  </div>
</template>
