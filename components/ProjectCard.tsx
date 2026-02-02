import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { metadata } = project;
  const imageUrl = metadata?.featured_image?.imgix_url;
  const technologies = metadata?.technologies || [];

  return (
    <article
      className="card group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {imageUrl && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={`${imageUrl}?w=800&h=400&fit=crop&auto=format,compress`}
            alt={metadata?.title || project.title}
            width={400}
            height={200}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      )}

      <div className="p-6">
        <h3 className="text-xl font-semibold text-secondary-900 mb-2 group-hover:text-primary-600 transition-colors">
          {metadata?.title || project.title}
        </h3>
        
        <p className="text-secondary-600 text-sm mb-4 line-clamp-3">
          {metadata?.description}
        </p>

        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {technologies.slice(0, 4).map((tech) => (
              <span
                key={tech.id}
                className="px-2 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded"
              >
                {tech.metadata?.name || tech.title}
              </span>
            ))}
            {technologies.length > 4 && (
              <span className="px-2 py-1 bg-secondary-100 text-secondary-600 text-xs font-medium rounded">
                +{technologies.length - 4} more
              </span>
            )}
          </div>
        )}

        {metadata?.project_url && (
          <a
            href={metadata.project_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-primary-600 font-medium text-sm hover:text-primary-700 transition-colors"
          >
            View Project
            <svg
              className="ml-1 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        )}
      </div>
    </article>
  );
}