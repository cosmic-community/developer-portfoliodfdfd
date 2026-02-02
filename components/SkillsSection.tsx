import { Skill, SkillCategory } from '@/types';

interface SkillsSectionProps {
  skills: Skill[];
}

const categoryLabels: Record<SkillCategory, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  design: 'Design',
  devops: 'DevOps',
  other: 'Other',
};

const categoryColors: Record<SkillCategory, string> = {
  frontend: 'bg-blue-500',
  backend: 'bg-green-500',
  design: 'bg-purple-500',
  devops: 'bg-orange-500',
  other: 'bg-gray-500',
};

const proficiencyWidth: Record<string, string> = {
  beginner: 'w-1/4',
  intermediate: 'w-2/4',
  advanced: 'w-3/4',
  expert: 'w-full',
};

export default function SkillsSection({ skills }: SkillsSectionProps) {
  if (!skills || skills.length === 0) {
    return null;
  }

  const skillsByCategory = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    const category = skill.metadata?.category?.key || 'other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(skill);
    return acc;
  }, {});

  const categoryOrder: SkillCategory[] = ['frontend', 'backend', 'devops', 'design', 'other'];

  return (
    <section id="skills" className="py-20 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-heading">Skills & Technologies</h2>
          <p className="section-subheading mx-auto">
            The tools and technologies I use to bring ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryOrder
            .filter((categoryKey) => {
              const categorySkills = skillsByCategory[categoryKey];
              return categorySkills && categorySkills.length > 0;
            })
            .map((categoryKey) => {
              const categorySkills = skillsByCategory[categoryKey];
              
              if (!categorySkills || categorySkills.length === 0) {
                return null;
              }

              return (
                <div key={categoryKey} className="card p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={`w-3 h-3 rounded-full ${categoryColors[categoryKey] || 'bg-gray-500'}`}
                    />
                    <h3 className="text-lg font-semibold text-secondary-900">
                      {categoryLabels[categoryKey] || categoryKey}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {categorySkills.map((skill) => {
                      const proficiency = skill.metadata?.proficiency?.key || 'intermediate';
                      return (
                        <div key={skill.id}>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-secondary-700">
                              {skill.metadata?.name || skill.title}
                            </span>
                            <span className="text-xs text-secondary-500 capitalize">
                              {skill.metadata?.proficiency?.value || 'Intermediate'}
                            </span>
                          </div>
                          <div className="h-2 bg-secondary-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${categoryColors[categoryKey] || 'bg-gray-500'} rounded-full transition-all duration-500 ${proficiencyWidth[proficiency] || 'w-2/4'}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}