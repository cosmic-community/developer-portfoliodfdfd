import { Testimonial } from '@/types';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="py-20 bg-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-heading text-white">What People Say</h2>
          <p className="section-subheading text-secondary-400 mx-auto">
            Feedback from clients and colleagues I&apos;ve had the pleasure to work with.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => {
            const { metadata } = testimonial;
            const photoUrl = metadata?.photo?.imgix_url;

            return (
              <div
                key={testimonial.id}
                className="bg-secondary-800 rounded-xl p-8 relative"
              >
                {/* Quote Icon */}
                <svg
                  className="absolute top-6 right-6 w-12 h-12 text-secondary-700"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>

                <p className="text-secondary-300 text-lg mb-6 leading-relaxed">
                  &ldquo;{metadata?.quote}&rdquo;
                </p>

                <div className="flex items-center gap-4">
                  {photoUrl ? (
                    <img
                      src={`${photoUrl}?w=96&h=96&fit=crop&auto=format,compress`}
                      alt={metadata?.name || ''}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center text-white font-semibold">
                      {metadata?.name?.charAt(0) || 'T'}
                    </div>
                  )}
                  <div>
                    <h4 className="font-semibold text-white">
                      {metadata?.name}
                    </h4>
                    <p className="text-secondary-400 text-sm">
                      {metadata?.position}
                      {metadata?.company && ` at ${metadata.company}`}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}