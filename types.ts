export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface SelectDropdown {
  key: string;
  value: string;
}

export interface FileMetafield {
  url: string;
  imgix_url: string;
}

export interface Skill extends CosmicObject {
  type: 'skills';
  metadata: {
    name: string;
    category: SelectDropdown;
    proficiency?: SelectDropdown;
  };
}

export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    title: string;
    description: string;
    featured_image?: FileMetafield;
    project_url?: string;
    technologies?: Skill[];
  };
}

export interface WorkExperience extends CosmicObject {
  type: 'work-experience';
  metadata: {
    company: string;
    position: string;
    description?: string;
    start_date: string;
    end_date?: string | null;
    current_role: boolean;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    name: string;
    position?: string;
    company?: string;
    quote: string;
    photo?: FileMetafield;
  };
}

export type SkillCategory = 'frontend' | 'backend' | 'design' | 'devops' | 'other';
export type Proficiency = 'beginner' | 'intermediate' | 'advanced' | 'expert';