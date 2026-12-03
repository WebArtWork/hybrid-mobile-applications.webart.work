import { Component } from '@angular/core';
import { RATINGS, repoUrl, siteUrl, STUDENTS, type Student } from './students-2026.data';

const FIRST = 'Olexandra680';
const MEDAL_ORDER = ['platinum', 'gold', 'silver', 'bronze'];
const medalRank = (s: Student) => (s.rating ? MEDAL_ORDER.indexOf(s.rating) : MEDAL_ORDER.length);
const appRank = (s: Student) => (s.app?.done === 'plus' ? 0 : s.app?.done ? 1 : 2);
const cvRank =(s: Student) => (s.github === FIRST ? -1 : s.cvDone === 'plus' ? 0 : s.cvDone ? 1 : 2);

@Component({
	selector: 'app-students-2026',
	templateUrl: './students-2026.html',
	styleUrl: './students-2026.css',
})
export class Students2026 {
	readonly legend = [
		{ medal: '○', title: 'Без медалі', text: 'CV-сайт не готовий.' },
		{ medal: RATINGS.bronze.medal, title: 'Бронза', text: 'CV-сайт готовий.' },
		{
			medal: RATINGS.silver.medal,
			title: 'Срібло',
			text: 'у SPA-застосунку є маршрутизація.',
		},
		{ medal: RATINGS.gold.medal, title: 'Золото', text: 'сторінки застосунку працюють.' },
	];
	/** Medal first (gold, silver, bronze, none); within a medal Sherepera Oleksandra pinned, then CV with plus, then plain check, then the rest; then app check the same way; A–Z by name. */
	readonly students = [...STUDENTS].sort(
		(a, b) => medalRank(a) - medalRank(b) || cvRank(a) - cvRank(b) || appRank(a) - appRank(b) || a.name.localeCompare(b.name),
	);
	readonly ratings = RATINGS;
	readonly repoUrl = repoUrl;
	readonly siteUrl = siteUrl;
}
