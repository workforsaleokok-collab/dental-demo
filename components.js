export const createServiceCard = (service) => {
    return `
        <div class="service-card group bg-white p-8 rounded-[2.5rem] border border-slate-100 hover:border-sky-200 transition-all cursor-default shadow-sm hover:shadow-xl hover:shadow-sky-50">
            <div class="w-16 h-16 bg-${service.color}-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-${service.color}-500 group-hover:text-white transition-all duration-500">
                <i data-lucide="${service.icon}" class="w-8 h-8 text-${service.color}-600 group-hover:text-white"></i>
            </div>
            <h4 class="text-xl font-bold mb-3 text-slate-800">${service.title}</h4>
            <p class="text-slate-500 text-sm leading-relaxed">${service.description}</p>
        </div>
    `;
};

export const createWhyBlock = (feature) => {
    return `
        <div class="group flex flex-col items-center text-center p-10 border border-white/10 rounded-[3rem] hover:bg-white/5 transition-all duration-500">
            <div class="w-20 h-20 bg-sky-500/10 rounded-3xl flex items-center justify-center mb-8 text-sky-400 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all">
                <i data-lucide="${feature.icon}" class="w-10 h-10"></i>
            </div>
            <h4 class="text-2xl font-bold mb-4">${feature.title}</h4>
            <p class="text-slate-400 text-sm leading-relaxed">${feature.desc}</p>
        </div>
    `;
};

export const createTestimonialCard = (review) => {
    return `
        <div class="min-w-[350px] md:min-w-[450px] bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 flex flex-col justify-between hover:bg-sky-50/50 transition-colors">
            <div>
                <div class="flex text-yellow-400 mb-6">
                    ${Array(5).fill('<i data-lucide="star" class="w-5 h-5 fill-current"></i>').join('')}
                </div>
                <p class="text-slate-700 text-lg italic leading-relaxed mb-8">"${review.text}"</p>
            </div>
            <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-sky-200 rounded-full flex items-center justify-center font-bold text-sky-700 uppercase">
                    ${review.author[0]}
                </div>
                <div>
                    <p class="font-bold text-slate-900">${review.author}</p>
                    <p class="text-xs text-slate-400 font-medium uppercase tracking-widest">${review.role}</p>
                </div>
            </div>
        </div>
    `;
};
