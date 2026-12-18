export interface RegistrationDatabase {
  public: {
    Tables: {
      registration_teams: {
        Row: {
          id: string;
          team_id: string;
          team_name: string;
          status: "submitted";
          consent_at: string;
          created_at: string;
        };
        Insert: { id?: string; team_id: string; team_name: string; status?: "submitted"; consent_at?: string; created_at?: string };
        Update: Partial<{ team_name: string; status: "submitted" }>;
        Relationships: [];
      };
      registration_participants: {
        Row: {
          id: string;
          team_id: string;
          full_name: string;
          email: string;
          college_name: string;
          is_lead: boolean;
          whatsapp_number: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          team_id: string;
          full_name: string;
          email: string;
          college_name: string;
          is_lead?: boolean;
          whatsapp_number?: string | null;
          created_at?: string;
        };
        Update: Partial<{ full_name: string; email: string; college_name: string; is_lead: boolean; whatsapp_number: string | null }>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      create_team_registration: {
        Args: { p_team_id: string; p_team_name: string; p_lead: RegistrationParticipantInput; p_members: RegistrationParticipantInput[]; p_consent: boolean };
        Returns: undefined;
      };
      get_public_team_directory: {
        Args: { p_offset: number; p_limit: number };
        Returns: { team_name: string; member_count: number; total_count: number }[];
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

interface RegistrationParticipantInput {
  fullName: string;
  email: string;
  collegeName: string;
  whatsappNumber?: string;
}
