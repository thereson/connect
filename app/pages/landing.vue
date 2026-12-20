<!-- app/pages/landing.vue -->
<template>
  <div>
    <!-- Nav -->
    <header class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
      <NuxtLink to="/landing" class="text-lg font-bold tracking-tight text-indigo-600">
        CareerConnect
      </NuxtLink>
      <nav class="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-600">
        <a href="#features" class="hover:text-gray-900 transition">Features</a>
        <a href="#how" class="hover:text-gray-900 transition">How it works</a>
        <a href="#paths" class="hover:text-gray-900 transition">Career paths</a>
      </nav>
      <div class="flex items-center gap-2">
        <NuxtLink to="/" class="px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-gray-900 transition">
          Sign in
        </NuxtLink>
        <NuxtLink to="/" class="px-4 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition">
          Get started
        </NuxtLink>
      </div>
    </header>

    <!-- Hero -->
    <section class="max-w-6xl mx-auto px-4 pt-16 pb-20 text-center">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium border border-indigo-100">
        ✦ Built for people on the same path
      </span>
      <h1 class="text-4xl md:text-5xl font-bold tracking-tight mt-6 max-w-3xl mx-auto leading-tight">
        Find your people.<br />Form your team.<br />Build something real.
      </h1>
      <p class="text-gray-500 text-lg mt-6 max-w-xl mx-auto">
        CareerConnect brings together people with similar career paths to collaborate on projects, share what they're building, and get paid for their work — all in one place.
      </p>
      <div class="flex items-center justify-center gap-3 mt-8">
        <NuxtLink to="/" class="px-6 py-3 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition shadow-sm">
          Start for free
        </NuxtLink>
        <NuxtLink to="/projects" class="px-6 py-3 bg-white text-gray-700 text-sm font-semibold rounded-xl border border-gray-200 hover:bg-gray-50 transition">
          Browse projects
        </NuxtLink>
      </div>
    </section>

    <!-- Feature grid -->
    <section id="features" class="max-w-6xl mx-auto px-4 py-16 border-t border-gray-100">
      <div class="text-center mb-12">
        <h2 class="text-2xl font-bold tracking-tight">Everything you need to build together</h2>
        <p class="text-gray-500 mt-2 text-sm">One platform for community, teams, projects, and commerce.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-6">
        <div v-for="f in features" :key="f.title" class="p-6 rounded-2xl border border-gray-100 bg-gray-50/50">
          <div class="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center text-lg mb-4">{{ f.icon }}</div>
          <h3 class="font-semibold text-gray-900">{{ f.title }}</h3>
          <p class="text-sm text-gray-500 mt-2 leading-relaxed">{{ f.description }}</p>
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section id="how" class="max-w-6xl mx-auto px-4 py-16 border-t border-gray-100">
      <div class="text-center mb-12">
        <h2 class="text-2xl font-bold tracking-tight">How it works</h2>
        <p class="text-gray-500 mt-2 text-sm">From posting to shipping in four steps.</p>
      </div>
      <div class="grid md:grid-cols-4 gap-4">
        <div v-for="(step, i) in steps" :key="step.title" class="relative p-5 rounded-2xl border border-gray-100 bg-white">
          <span class="absolute -top-3 left-5 w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
            {{ i + 1 }}
          </span>
          <h3 class="font-semibold text-sm mt-2">{{ step.title }}</h3>
          <p class="text-xs text-gray-500 mt-1.5 leading-relaxed">{{ step.description }}</p>
        </div>
      </div>
    </section>

    <!-- Career paths -->
    <section id="paths" class="max-w-6xl mx-auto px-4 py-16 border-t border-gray-100">
      <div class="text-center mb-10">
        <h2 class="text-2xl font-bold tracking-tight">Built for every career path</h2>
        <p class="text-gray-500 mt-2 text-sm">Whatever you're building toward, find people headed the same way.</p>
      </div>
      <div class="flex flex-wrap justify-center gap-3">
        <span v-for="path in paths" :key="path" class="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700">
          {{ path }}
        </span>
      </div>
    </section>

    <!-- CTA -->
    <section class="max-w-6xl mx-auto px-4 py-16">
      <div class="rounded-3xl bg-indigo-600 px-6 py-14 text-center">
        <h2 class="text-2xl md:text-3xl font-bold text-white tracking-tight">Your next project starts with the right team.</h2>
        <p class="text-indigo-100 mt-3 max-w-md mx-auto text-sm">
          Join a community of builders on the same path — post what you're working on, form your team, and ship.
        </p>
        <NuxtLink to="/" class="inline-block mt-6 px-6 py-3 bg-white text-indigo-700 text-sm font-semibold rounded-xl hover:bg-indigo-50 transition">
          Get started — it's free
        </NuxtLink>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-gray-100">
      <div class="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
        <p>© {{ new Date().getFullYear() }} CareerConnect. All rights reserved.</p>
        <div class="flex gap-6">
          <a href="#" class="hover:text-gray-600 transition">Privacy</a>
          <a href="#" class="hover:text-gray-600 transition">Terms</a>
          <a href="#" class="hover:text-gray-600 transition">Contact</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'landing' })

const features = [
  { icon: '🛒', title: 'Collaboration Marketplace', description: 'Post projects open for collaboration — free or paid — and track collaborator slots as your team fills up.' },
  { icon: '👥', title: 'Form your team', description: 'Bring together people on the same career path. Define roles, fill slots, and start building.' },
  { icon: '🏪', title: 'Asset Store', description: 'Sell designs, templates, and code — or buy what you need to jumpstart your next project.' },
  { icon: '📰', title: 'Community feed', description: 'Share progress, ask questions, and post what\'s on your mind. Posts can turn into projects.' },
  { icon: '🏆', title: 'Top performers', description: 'See the most active and highly-rated members. Build a reputation that follows your work.' },
  { icon: '📁', title: 'Portfolio', description: 'Every completed project adds to a portfolio that proves what you can do.' },
]

const steps = [
  { title: 'Create your profile', description: 'Add your career path, skills, and what you want to work on.' },
  { title: 'Find your people', description: 'Discover projects and members matching your path.' },
  { title: 'Fill the slots', description: 'Join a team or post your own project with open collaborator slots.' },
  { title: 'Build & ship', description: 'Collaborate in a shared workspace and add the result to your portfolio.' },
]

const paths = ['Fullstack Developer', 'UI/UX Designer', 'Backend Engineer', 'Product Marketer', 'Mobile Developer', 'Data Scientist', 'Content Writer', 'DevOps']
</script>