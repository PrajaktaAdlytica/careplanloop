import { Team } from '../components/Team';

export const metadata = {
  title: 'Team',
  description: 'Fictional profiles for the CarePlanLoop research-stage concept.',
};

export default function TeamPage() {
  return <main id="main-content"><Team standalone /></main>;
}
