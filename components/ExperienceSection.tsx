import { WorkExperience } from '@/types';

interface ExperienceSectionProps {
  experiences: WorkExperience[];
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function parseMarkdownList(text: string): string[] {
  if (!text) return [];
  return text
    .split('\n')
    .map((line) => line.replace(/^[-*]\s*/, '').trim())
    .filter((line) => line.length > 0);
}

export default function ExperienceSection({ experiences }: ExperienceSectionProps) {
  if (!experiences || experiences.length === 0) {
    return null;
  }

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-heading">Work Experience</h2>
          <p className="section-subheading mx-auto">
            My professional journey and the companies I&apos;ve had the pleasure to work with.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-secondary-200" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((experience, index) => {
              const { metadata } = experience;
              const isEven = index % 2 === 0;
              const bulletPoints = parseMarkdownList(metadata?.description || '');

              return (
                <div
                  key={experience.id}
                  className={`relative flex flex-col md:flex-row ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-white shadow" />

                  {/* Content */}
                  <div
                    className={`ml-8 md:ml-0 md:w-1/2 ${
                      isEven ? 'md:pl-12' : 'md:pr-12 md:text-right'
                    }`}
                  >
                    <div className="card p-6">
                      <div className="flex items-center gap-2 mb-2">
                        {metadata?.current_role && (
                          <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded">
                            Current
                          </span>
                        )}
                        <span className="text-sm text-secondary-500">
                          {formatDate(metadata?.start_date || '')} -{' '}
                          {metadata?.current_role
                            ? 'Present'
                            : metadata?.end_date
                            ? formatDate(metadata.end_date)
                            : 'Present'}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold text-secondary-900 mb-1">
                        {metadata?.position}
                      </h3>
                      <p className="text-primary-600 font-medium mb-4">
                        {metadata?.company}
                      </p>

                      {bulletPoints.length > 0 && (
                        <ul className={`space-y-2 ${isEven ? '' : 'md:text-left'}`}>
                          {bulletPoints.map((point, pointIndex) => (
                            <li
                              key={pointIndex}
                              className="flex items-start gap-2 text-sm text-secondary-600"
                            >
                              <svg
                                className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}