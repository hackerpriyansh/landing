import { getTestimonials } from '@/lib/data';

export default async function TestimonialsList() {
  const testimonials = await getTestimonials();

  return (
    <div className="grid gap-8 p-8">
      {testimonials.map((t) => (
        <div key={t.id} className="p-8 bg-gray-100 dark:bg-zinc-900 rounded-2xl border border-gray-200 dark:border-zinc-800 shadow-sm">
          <p className="text-xl italic font-medium">"{t.content}"</p>
          <div className="mt-6 flex items-center gap-4">
            {t.avatar && <img src={t.avatar} className="w-12 h-12 rounded-full" alt={t.name} />}
            <div>
              <p className="font-bold">{t.name}</p>
              {t.company && <p className="text-sm text-gray-500">{t.company}</p>}
            </div>
          </div>
        </div>
      ))}
      {testimonials.length === 0 && <p className="text-gray-400">No testimonials yet.</p>}
    </div>
  );
}
