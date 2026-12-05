export type Rating = 'bronze' | 'silver' | 'gold' | 'platinum';

export interface Student {
	/** Full name in English, as the student gave it in chat. */
	name: string;
	github: string;
	/** CV website repo, the repo name is also its domain. */
	cv: string;
	/** Application project, the repo name is also its domain. */
	app?: { repo: string; title: string; /** Application is completed. */ done?: boolean | 'plus' };
	rating?: Rating;
	/** CV website is completed. */
	cvDone?: boolean | 'plus';
}

export const RATINGS: Record<Rating, { medal: string; label: string }> = {
	bronze: { medal: '🥉', label: 'Bronze medal' },
	silver: { medal: '🥈', label: 'Silver medal' },
	gold: { medal: '🥇', label: 'Gold medal' },
	platinum: { medal: '🏆', label: 'Platinum trophy' },
};

const ORG = 'https://github.com/IT-Kamianets';

export const repoUrl = (repo: string) => `${ORG}/${repo}`;
export const siteUrl = (repo: string) => `https://${repo}`;

export const STUDENTS: Student[] = [
	{
		name: 'Alexeenko Rostislav',
		github: 'SilverGH1',
		cv: 'rostislav-alexeenko.itkamianets.com',
		cvDone: true,
		rating: 'gold',
		app: { repo: 'forge.itkamianets.com', title: 'Forge', done: true },
	},
	{
		name: 'Bekterev Oleksandr',
		github: 'artosich',
		cv: 'bekterev-oleksandr.itkamianets.com',
		cvDone: true,
		rating: 'gold',
		app: { repo: 'mysport.itkamianets.com', title: 'MySport', done: true },
	},
	{
		name: 'Bodyk Maksym',
		github: 'SakuraByte',
		cv: 'bodyk-maksym.itkamianets.com',
		cvDone: true,
		rating: 'gold',
		app: { repo: 'obsidian-ai-hub.itkamianets.com', title: 'Obsidian AI Hub', done: true },
	},
	{
		name: 'Furman Kamila',
		github: 'Kamila-k2',
		cv: 'furman-kamila.itkamianets.com',
		cvDone: true,
		rating: 'gold',
		app: { repo: 'tattoo.itkamianets.com', title: 'Tattoo', done: true },
	},
	{
		name: 'Khmeliovska Daria',
		github: 'drswks',
		cv: 'khmeliovska-daria.itkamianets.com',
		cvDone: true,
		rating: 'gold',
		app: { repo: 'hairlab.itkamianets.com', title: 'HairLab', done: true },
	},
	{
		name: 'Korennyi Yurii',
		github: 'korennyi228',
		cv: 'korennyi-yurii.itkamianets.com',
		app: { repo: 'bikepath.itkamianets.com', title: 'BikePath' },
	},
	{
		name: 'Kushnir Daniil',
		github: 'Kushnir-Daniil',
		cv: 'kushnir-daniil.itkamianets.com',
		cvDone: 'plus',
		rating: 'gold',
		app: { repo: 'cyber-detective.itkamianets.com', title: 'Cyber Detective', done: true },
	},
	{
		name: 'Liashuk Nikita',
		github: 'lyashuknk69',
		cv: 'liashuk-nikita.itkamianets.com',
		cvDone: true,
		rating: 'gold',
		app: { repo: 'fpv.itkamianets.com', title: 'FPV Drone Academy', done: true },
	},
	{
		name: 'Melnyk Dmytro',
		github: 'DmitroMELNYK',
		cv: 'melnyk-dmytro.itkamianets.com',
		cvDone: true,
		rating: 'gold',
		app: { repo: 'callout.itkamianets.com', title: 'Callout', done: true },
	},
	{
		name: 'Oliinyk Kostia',
		github: 'olinykkostia',
		cv: 'kostia-oliinyk.itkamianets.com',
		cvDone: true,
		rating: 'gold',
		app: { repo: 'spotsport.itkamianets.com', title: 'SpotSport', done: true },
	},
	{
		name: 'Poliuliak Maksim',
		github: 'Maxim2202',
		cv: 'poliuliak-maksim.itkamianets.com',
	},
	{
		name: 'Riabyi Vadim',
		github: 'Vadim1287',
		cv: 'vadim-riabyi.itkamianets.com',
		app: { repo: 'volley.itkamianets.com', title: 'Volley' },
	},
	{
		name: 'Sherepera Oleksandra',
		github: 'Olexandra680',
		cv: 'oleksandra-sherepera.itkamianets.com',
		cvDone: 'plus',
		rating: 'gold',
		app: { repo: 'sceneseek.itkamianets.com', title: 'SceneSeek', done: 'plus' },
	},
	{
		name: 'Skyrdenko Oleksandr',
		github: 'Sant1agoAm1gos',
		cv: 'oleksandr-skyrdenko.itkamianets.com',
		cvDone: true,
		rating: 'gold',
		app: { repo: 'yump.itkamianets.com', title: 'YUMP', done: 'plus' },
	},
	{
		name: 'Tarasenko Kateryna',
		github: 'kate1rina19',
		cv: 'tarasenko-kateryna.itkamianets.com',
		cvDone: true,
		rating: 'gold',
		app: { repo: 'math.itkamianets.com', title: 'Math', done: true },
	},
];
