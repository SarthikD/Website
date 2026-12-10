'use client';

import { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import FadeIn from '../FadeIn';
import SectionHeading from '../SectionHeading';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO, HealthSync',
    company: 'Healthcare Startup',
    content:
      'YOHOSys delivered our healthcare app in just 8 weeks something our previous team estimated would take 6 months. The FlutterFlow expertise was evident from day one. The app is performant, beautiful and our users love it.',
    rating: 5,
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Founder, QuickMart',
    company: 'E-Commerce',
    content:
      'Working with YOHOSys was a game-changer. They understood our marketplace vision and translated it into a polished app that handles thousands of orders daily. Their attention to UX details sets them apart.',
    rating: 5,
  },
  {
    name: 'Jennifer Park',
    role: 'Product Director, FinTrack',
    company: 'FinTech',
    content:
      'The team at YOHOSys combines deep technical knowledge with genuine care for the end-user experience. Our dashboard app exceeded all performance benchmarks and our clients are thrilled with the interface.',
    rating: 5,
  },
  {
    name: 'David Thompson',
    role: 'VP Engineering, GovConnect',
    company: 'Government',
    content:
      'Security, accessibility and performance YOHOSys nailed all three. The citizen portal they built handles 50k+ users with zero downtime. Their process is transparent organized and highly professional.',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'CEO, EduLearn',
    company: 'EdTech',
    content:
      'From the first consultation to post-launch support, YOHOSys has been exceptional. They built our e-learning platform in record time and the cross-platform consistency is remarkable.',
    rating: 5,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-surface">
      <div className="container-custom mx-auto px-4 lg:px-8">
        <SectionHeading
          badge="Testimonials"
          title='What Our <span class="gradient-text">Clients Say</span>'
          subtitle="Don't take our word for it. Here's what industry leaders say about working with YOHOSys."
        />

        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="relative bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
              {/* Quote icon */}
              <div className="absolute top-8 left-8 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Quote size={24} className="text-primary" />
              </div>

              {/* Content */}
              <div className="pt-8">
                <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8 font-medium">
                  &ldquo;{testimonials[active].content}&rdquo;
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
                      {testimonials[active].name[0]}
                    </div>
                    <div>
                      <p className="font-bold text-foreground">
                        {testimonials[active].name}
                      </p>
                      <p className="text-sm text-muted">
                        {testimonials[active].role}
                      </p>
                      <div className="flex gap-1 mt-1">
                        {Array(testimonials[active].rating)
                          .fill(0)
                          .map((_, j) => (
                            <Star
                              key={j}
                              size={14}
                              className="fill-yellow-400 text-yellow-400"
                            />
                          ))}
                      </div>
                    </div>
                  </div>

                  {/* Nav arrows */}
                  <div className="flex gap-2">
                    <button
                      onClick={prev}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={next}
                      className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Dots */}
              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === active
                        ? 'w-8 bg-primary'
                        : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
