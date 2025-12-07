<script lang="ts">
  import { enhance } from '$app/forms';

  // These props come from the form action result
  interface FormData {
    success?: boolean;
    data?: { email?: string; message?: string };
    errors?: { email?: string[]; message?: string[] };
  }

  let { form = null }: { form: FormData | null } = $props();

  let loading = $state(false);

  function resetForm() {
    form = null;
  }
</script>

<section id="contact-conversion" class="max-w-4xl mx-auto my-20 p-10 bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl shadow-indigo-900/20">
  <div class="text-center">
    <h2 class="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 mb-4">
      Ready to Launch?
    </h2>
    <p class="text-slate-400 text-lg max-w-2xl mx-auto mb-8">
      The architecture is built for high-ticket consulting and freelance leads. Let's discuss your project's AEO strategy.
    </p>
  </div>

  {#if form?.success}
    <div class="bg-indigo-900/30 border border-indigo-500/50 rounded-lg p-8 text-center">
      <div class="text-4xl mb-4">🚀</div>
      <h3 class="text-xl font-bold text-white mb-2">Inquiry Received!</h3>
      <p class="text-indigo-200">
        Engine B has logged your request. I will analyze your brief and respond within 24 hours.
      </p>
      <button
        onclick={resetForm}
        class="mt-6 text-sm text-indigo-400 hover:text-white underline"
      >
        Send another message
      </button>
    </div>
  {:else}
    <form
      method="POST"
      use:enhance={() => {
        loading = true;
        return async ({ update }) => {
          await update();
          loading = false;
        };
      }}
      class="space-y-6"
    >
      <div>
        <label for="conversion-email" class="block text-sm font-medium text-slate-300 mb-1">Email Address</label>
        <input
          type="email"
          id="conversion-email"
          name="email"
          value={form?.data?.email ?? ''}
          placeholder="your-project-lead@example.com"
          class="w-full px-4 py-3 bg-slate-800 border {form?.errors?.email ? 'border-red-500' : 'border-slate-700'} rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-white placeholder-slate-500"
        />
        {#if form?.errors?.email}
          <p class="text-red-400 text-xs mt-1">{form.errors.email[0]}</p>
        {/if}
      </div>

      <div>
        <label for="conversion-message" class="block text-sm font-medium text-slate-300 mb-1">Project Brief</label>
        <textarea
          id="conversion-message"
          name="message"
          rows={4}
          placeholder="Briefly describe your project scope and goals..."
          class="w-full px-4 py-3 bg-slate-800 border {form?.errors?.message ? 'border-red-500' : 'border-slate-700'} rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors text-white placeholder-slate-500 resize-none"
        >{form?.data?.message ?? ''}</textarea>
        {#if form?.errors?.message}
          <p class="text-red-400 text-xs mt-1">{form.errors.message[0]}</p>
        {/if}
      </div>

      <button
        type="submit"
        disabled={loading}
        class="w-full py-3 bg-cyan-600 text-white font-semibold rounded-lg hover:bg-cyan-500 transition-colors shadow-lg shadow-cyan-600/40 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
      >
        {#if loading}
          <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing...
        {:else}
          Initiate Service Contract Inquiry →
        {/if}
      </button>
    </form>
  {/if}
</section>
