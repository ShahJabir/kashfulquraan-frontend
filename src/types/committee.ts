export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  department: string;
  experience: string;
  photo: string;
  contact?: {
    phone?: string;
    email?: string;
  };
  designation?: string;
}

export interface CommitteeCardProps {
  member: CommitteeMember;
}