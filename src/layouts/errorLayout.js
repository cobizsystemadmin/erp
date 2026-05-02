// ErrorView Layout
export const ErrorView = (code, title, message) => `
  <div class="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4 transition-colors duration-300">
    
    <div class="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-2xl overflow-hidden">
      
      	<div class="p-8 text-center">
        
			<!-- Error Code -->
			<div class="mb-4">
				<span class="text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight">
					${code}
				</span>
			</div>

			<!-- Title -->
			<h1 class="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-2">
				${title}
			</h1>

			<!-- Message -->
			<p class="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
				${message}
			</p>

			<!-- Action -->
			<button 
			onclick="window.history.back()" 
			class="w-full py-3 px-4 bg-white text-slate-800 font-semibold rounded-xl border border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-700 transition-all active:scale-[0.98]">
			Return to Previous Page
			</button>

      	</div>

      	<!-- Footer -->
		<div class="bg-slate-50 dark:bg-slate-800/50 px-8 py-4 border-t border-slate-100 dark:border-slate-800">
			<p class="text-xs text-slate-400 dark:text-slate-500">
			If you believe this is a mistake, please contact your system administrator.
			</p>
		</div>
    </div>
  </div>
`;