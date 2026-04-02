'use client';

import { useState, useEffect } from 'react';

export default function AdminPanel() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [newTestimonial, setNewTestimonial] = useState({ name: '', content: '', company: '' });

  // Load from local storage for demo purposes
  useEffect(() => {
    const saved = localStorage.getItem('testimonials');
    if (saved) setTestimonials(JSON.parse(saved));
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = [...testimonials, { ...newTestimonial, id: Date.now().toString() }];
    setTestimonials(updated);
    localStorage.setItem('testimonials', JSON.stringify(updated));
    setNewTestimonial({ name: '', content: '', company: '' });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Management Panel</h1>
      
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Add Testimonial</h2>
        <form onSubmit={handleAdd} className="flex flex-col gap-4 bg-gray-50 dark:bg-zinc-900 p-8 rounded-2xl border border-gray-200 dark:border-zinc-800">
          <input 
            type="text" 
            placeholder="Name" 
            className="p-4 rounded-lg border dark:bg-zinc-800"
            value={newTestimonial.name}
            onChange={(e) => setNewTestimonial({...newTestimonial, name: e.target.value})}
            required
          />
          <input 
            type="text" 
            placeholder="Company" 
            className="p-4 rounded-lg border dark:bg-zinc-800"
            value={newTestimonial.company}
            onChange={(e) => setNewTestimonial({...newTestimonial, company: e.target.value})}
          />
          <textarea 
            placeholder="Testimonial content" 
            className="p-4 rounded-lg border dark:bg-zinc-800 h-32"
            value={newTestimonial.content}
            onChange={(e) => setNewTestimonial({...newTestimonial, content: e.target.value})}
            required
          />
          <button type="submit" className="p-4 bg-black text-white dark:bg-white dark:text-black rounded-lg font-bold">
            Add Testimonial
          </button>
        </form>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Current Testimonials</h2>
        <div className="flex flex-col gap-4">
          {testimonials.map((t) => (
            <div key={t.id} className="p-4 border rounded-lg">
              <p className="font-bold">{t.name} ({t.company})</p>
              <p>{t.content}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
