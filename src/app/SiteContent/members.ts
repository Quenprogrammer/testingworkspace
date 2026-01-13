export interface AdvisoryCouncilMember {
  name: string;
  phone: string;
  image: string;
  description: string;
  position: string;
}

export const boardMembers: AdvisoryCouncilMember[] = [
  {
    name: 'Hon. Justice Tijjani Abubakar (Chairman)',
    phone: '08036264604',
    image: 'img_2.png',
    position: 'Chairman',
    description:
      'The pioneer Chief Judge of Jigawa State and a widely respected judicial figure, currently a member of the Dutse Emirate Council. A Life Bencher of the Body of Benchers and former member of the National Judicial Council. He served for over 13 years as Chairman of the state’s Justice Sector & Law Reform Committee/Commission, overseeing landmark reforms in legal administration. Honored with the prestigious national award, Officer of the Federal Republic (OFR), since 2006.'
  },
  {
    name: 'Aisha S Jahun ',
    phone: '08033975402',
    image: 'img_2.png',
    position: 'Secretary',
    description:
      'Founder and Executive Director of Baba Azimi Foundation (BAF), Aisha Jahun is a passionate activist with over 20 years of experience in non-governmental and development work. She is widely respected for her expertise in gender advocacy, children’s rights, social justice, and strategic program implementation. She also excels in stakeholder coordination, community mobilization, and youth engagement.'
  },


];
