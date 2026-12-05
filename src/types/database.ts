/**
 * Hand-written Supabase row types matching
 * supabase/migrations/20261205120000_careerfriend_core_schema.sql
 * Regenerate with `supabase gen types typescript` once the project is linked.
 */

export type UserRole = "seeker" | "employer" | "admin"
export type OrgMemberRole = "owner" | "recruiter" | "viewer"
export type WorkArrangement = "remote" | "hybrid" | "onsite"
export type EmploymentType = "full-time" | "part-time" | "contract" | "internship"
export type ExperienceLevel = "entry" | "junior" | "mid" | "senior"
export type JobSource = "internal" | "external"
export type SalaryPeriod = "hour" | "year"
export type JobStatus = "draft" | "active" | "paused" | "closed"
export type ApplicationStatus =
  | "submitted"
  | "reviewed"
  | "interview"
  | "offer"
  | "rejected"
  | "withdrawn"

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          role: UserRole
          full_name: string
          email: string
          location: string | null
          desired_titles: string[]
          desired_pay_per_hour: number | null
          preferred_work_types: WorkArrangement[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          role?: UserRole
          full_name?: string
          email?: string
          location?: string | null
          desired_titles?: string[]
          desired_pay_per_hour?: number | null
          preferred_work_types?: WorkArrangement[]
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>
      }
      employer_orgs: {
        Row: {
          id: string
          name: string
          slug: string
          industry: string | null
          size_label: string | null
          headquarters: string | null
          about: string | null
          website: string | null
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          industry?: string | null
          size_label?: string | null
          headquarters?: string | null
          about?: string | null
          website?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database["public"]["Tables"]["employer_orgs"]["Insert"]>
      }
      employer_members: {
        Row: {
          org_id: string
          user_id: string
          role: OrgMemberRole
          created_at: string
        }
        Insert: {
          org_id: string
          user_id: string
          role?: OrgMemberRole
          created_at?: string
        }
        Update: Partial<Database["public"]["Tables"]["employer_members"]["Insert"]>
      }
      companies: {
        Row: {
          id: string
          org_id: string | null
          name: string
          initials: string
          color: string
          industry: string | null
          size_label: string | null
          headquarters: string | null
          about: string | null
          rating: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          org_id?: string | null
          name: string
          initials: string
          color?: string
          industry?: string | null
          size_label?: string | null
          headquarters?: string | null
          about?: string | null
          rating?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: Partial<Database["public"]["Tables"]["companies"]["Insert"]>
      }
      jobs: {
        Row: {
          id: string
          company_id: string
          org_id: string | null
          source: JobSource
          status: JobStatus
          title: string
          summary: string
          description: string[]
          responsibilities: string[]
          required_qualifications: string[]
          preferred_qualifications: string[]
          benefits: string[]
          keywords: string[]
          work_arrangement: WorkArrangement
          experience_level: ExperienceLevel
          location_city: string | null
          location_state: string | null
          location_zip: string | null
          location_display: string
          is_remote: boolean
          salary_min: number | null
          salary_max: number | null
          salary_period: SalaryPeriod | null
          salary_min_annual: number | null
          salary_max_annual: number | null
          company_name: string
          company_initials: string
          company_color: string
          company_rating: number | null
          banner_headline: string | null
          banner_background: string | null
          banner_foreground: string | null
          posted_at: string
          updated_at: string
          published_at: string | null
          created_by: string | null
        }
        Insert: {
          id?: string
          company_id: string
          org_id?: string | null
          source?: JobSource
          status?: JobStatus
          title: string
          summary?: string
          description?: string[]
          responsibilities?: string[]
          required_qualifications?: string[]
          preferred_qualifications?: string[]
          benefits?: string[]
          keywords?: string[]
          work_arrangement: WorkArrangement
          experience_level?: ExperienceLevel
          location_city?: string | null
          location_state?: string | null
          location_zip?: string | null
          location_display: string
          is_remote?: boolean
          salary_min?: number | null
          salary_max?: number | null
          salary_period?: SalaryPeriod | null
          salary_min_annual?: number | null
          salary_max_annual?: number | null
          company_name?: string
          company_initials?: string
          company_color?: string
          company_rating?: number | null
          banner_headline?: string | null
          banner_background?: string | null
          banner_foreground?: string | null
          posted_at?: string
          updated_at?: string
          published_at?: string | null
          created_by?: string | null
        }
        Update: Partial<Database["public"]["Tables"]["jobs"]["Insert"]>
      }
      job_employment_types: {
        Row: {
          job_id: string
          employment_type: EmploymentType
        }
        Insert: {
          job_id: string
          employment_type: EmploymentType
        }
        Update: Partial<Database["public"]["Tables"]["job_employment_types"]["Insert"]>
      }
      applications: {
        Row: {
          id: string
          job_id: string
          user_id: string
          status: ApplicationStatus
          full_name: string
          email: string
          resume_path: string | null
          resume_name: string | null
          cover_letter: string | null
          submitted_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          job_id: string
          user_id: string
          status?: ApplicationStatus
          full_name: string
          email: string
          resume_path?: string | null
          resume_name?: string | null
          cover_letter?: string | null
          submitted_at?: string
          updated_at?: string
        }
        Update: Partial<Database["public"]["Tables"]["applications"]["Insert"]>
      }
      saved_jobs: {
        Row: {
          user_id: string
          job_id: string
          saved_at: string
        }
        Insert: {
          user_id: string
          job_id: string
          saved_at?: string
        }
        Update: Partial<Database["public"]["Tables"]["saved_jobs"]["Insert"]>
      }
      hidden_jobs: {
        Row: {
          user_id: string
          job_id: string
          hidden_at: string
        }
        Insert: {
          user_id: string
          job_id: string
          hidden_at?: string
        }
        Update: Partial<Database["public"]["Tables"]["hidden_jobs"]["Insert"]>
      }
    }
    Views: {
      job_cards: {
        Row: {
          id: string
          title: string
          summary: string
          source: JobSource
          status: JobStatus
          work_arrangement: WorkArrangement
          experience_level: ExperienceLevel
          location_display: string
          is_remote: boolean
          salary_min: number | null
          salary_max: number | null
          salary_period: SalaryPeriod | null
          salary_min_annual: number | null
          salary_max_annual: number | null
          company_id: string
          company_name: string
          company_initials: string
          company_color: string
          company_rating: number | null
          banner_headline: string | null
          banner_background: string | null
          banner_foreground: string | null
          posted_at: string
          updated_at: string
          employment_types: EmploymentType[]
        }
      }
    }
    Functions: Record<string, never>
    Enums: {
      user_role: UserRole
      org_member_role: OrgMemberRole
      work_arrangement: WorkArrangement
      employment_type: EmploymentType
      experience_level: ExperienceLevel
      job_source: JobSource
      salary_period: SalaryPeriod
      job_status: JobStatus
      application_status: ApplicationStatus
    }
  }
}
